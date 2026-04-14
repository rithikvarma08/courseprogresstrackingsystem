import Chart from 'chart.js/auto';
import api from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
  const activityCanvas = document.getElementById('activityChart');
  const skillsCanvas = document.getElementById('skillsChart');
  if (!activityCanvas || !skillsCanvas) return;

  // Initial Load
  loadDashboard(activityCanvas, skillsCanvas);

  // Requirement: Refresh dashboard data automatically every 2 minutes
  setInterval(() => {
    loadDashboard(activityCanvas, skillsCanvas);
  }, 120000);

  // Handle Logout
  const logoutBtn = document.querySelector('a[href="/index.html"]');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    });
  }
});

async function loadDashboard(activityCanvas, skillsCanvas) {
  // Initialize UI with user data from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (user.email) {
    document.getElementById('welcome-message').textContent = `Welcome back, ${user.email.split('@')[0]}! 👋`;
  }

    try {
    const response = await api.get('/api/dashboard/student');
    const { stats, enrolledCourses: initialCourses } = response.data;
    
    // Requirement 5 & 6: Fetch granular activity from the new high-precision endpoint
    const weeklyRes = await api.get(`/api/activity/study-time/${user.id}`);
    const weeklyActivity = weeklyRes.data;

    const progressRes = await api.get(`/api/progress/user/courses-progress/${user.id}`);
    const enrolledCourses = progressRes.data;

    // 1. Render Activity Chart (Line)
    const activityLabels = weeklyActivity.map(p => p.label);
    const activityValues = weeklyActivity.map(p => p.minutes / 60);
    renderActivityChart(activityCanvas, activityLabels, activityValues);

    // 2. Render Skills Chart (Doughnut)
    const categoryCounts = enrolledCourses.reduce((acc, course) => {
      acc[course.category] = (acc[course.category] || 0) + 1;
      return acc;
    }, {});
    renderSkillsChart(skillsCanvas, Object.keys(categoryCounts), Object.values(categoryCounts));

    // 3. Update Stats Widgets
    const enrolledCard = stats.find(s => s.label === 'Enrolled Courses');
    const completedCard = stats.find(s => s.label === 'Completed Courses');
    const hoursCard = stats.find(s => s.label === 'Learning Hours');

    if (enrolledCard) document.getElementById('count-enrolled').textContent = enrolledCard.value;
    if (completedCard) document.getElementById('count-completed').textContent = completedCard.value;
    if (hoursCard) {
      const hoursVal = hoursCard.value.replace('h', '');
      document.getElementById('count-hours').innerHTML = `${hoursVal} <span class="text-xs text-slate-500 font-normal">hrs</span>`;
    }

    // 4. Render Enrolled Courses List
    const enrolledListEl = document.getElementById('enrolled-courses-list');
    const completedListEl = document.getElementById('completed-courses-list');
    const completedSec = document.getElementById('completed-section');

    const inProgress = enrolledCourses.filter(c => c.progressPercent < 100);
    const completed = enrolledCourses.filter(c => c.progressPercent === 100);

    if (inProgress.length === 0) {
        enrolledListEl.innerHTML = '<div class="col-span-full py-8 text-center text-slate-500 italic">No courses in progress. Visit the catalog to get started!</div>';
    } else {
        enrolledListEl.innerHTML = inProgress.map(course => renderCourseCard(course)).join('');
    }

    if (completed.length > 0) {
        completedSec.classList.remove('hidden');
        completedListEl.innerHTML = completed.map(course => renderCourseCard(course, true)).join('');
    } else {
        completedSec.classList.add('hidden');
    }

  } catch (error) {
    console.error('Error loading dashboard data:', error);
  }
}

function renderCourseCard(course, isComplete = false) {
    return `
        <div class="group relative bg-slate-800/40 hover:bg-slate-800/80 border border-slate-700/50 rounded-xl p-5 transition-all cursor-pointer hover:border-indigo-500/30" onclick="window.location.href='/course.html?id=${course.id}'">
          <div class="flex items-start justify-between mb-2">
            <div>
              <h4 class="font-bold text-white group-hover:text-indigo-400 transition-colors mb-1">${course.title}</h4>
              <span class="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 ${isComplete ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/10' : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/10'} rounded border">${course.category}</span>
            </div>
            <div class="text-right flex flex-col items-end gap-1">
                <span class="text-xs font-mono ${isComplete ? 'text-emerald-400' : 'text-slate-500'}">${isComplete ? 'Done' : course.progressPercent + '%'}</span>
                ${isComplete ? '<span class="text-[9px] px-1.5 py-0.5 bg-emerald-500 text-white rounded font-bold uppercase tracking-wider">Completed</span>' : ''}
            </div>
          </div>

          <div class="flex items-center gap-4 mb-4 text-[11px] text-slate-500 font-medium">
            <div class="flex items-center gap-1.5">
              <svg class="h-3.5 w-3.5 ${isComplete ? 'text-emerald-500' : 'text-indigo-500'}" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span>${course.completedVideos || 0} / ${course.totalVideos || 0} Videos</span>
            </div>
            <div class="flex items-center gap-1.5 border-l border-slate-700 pl-4">
              <svg class="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span>${Math.round((course.totalMinutesSpent || 0) / 60 * 10) / 10}h spent</span>
            </div>
          </div>

          <div class="w-full bg-slate-900 rounded-full h-1">
            <div class="${isComplete ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-gradient-to-r from-indigo-500 to-cyan-400'} h-1 rounded-full transition-all duration-700" style="width: ${course.progressPercent}%"></div>
          </div>
        </div>
    `;
}

function renderActivityChart(canvas, labels, data) {
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 400);
  gradient.addColorStop(0, 'rgba(99, 102, 241, 0.4)');
  gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

  new Chart(canvas, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        borderColor: '#6366f1',
        backgroundColor: gradient,
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: '#22d3ee',
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: 'rgba(255, 255, 255, 0.03)' }, ticks: { color: '#64748b', font: { size: 10 } } },
        x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 10 } } }
      }
    }
  });
}

function renderSkillsChart(canvas, labels, data) {
    new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#6366f1', '#22d3ee', '#14b8a6', '#f59e0b', '#ec4899', '#8b5cf6'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: '#94a3b8', boxWidth: 12, padding: 15, font: { size: 11 } }
                }
            }
        }
    });
}
