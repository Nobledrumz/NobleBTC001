// Mobile menu toggle & icons
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.toggle('hidden'));
  }

  // Open Terms/Privacy modals when linked
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#terms' || id === '#privacy') {
        e.preventDefault();
        const dlg = document.querySelector(id);
        if (dlg) dlg.showModal();
      }
    });
  });

  // Sample Equity Curve Chart (replace with real data)
  const ctx = document.getElementById('equityChart');
  if (ctx) {
    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const data = [10000, 10600, 10350, 11250, 11800, 12100, 12650, 12400, 13100, 13900, 14500, 15100];
    new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Equity (USD)',
          data,
          fill: false,
          tension: 0.25
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: true } },
        scales: {
          y: { beginAtZero: false }
        }
      }
    });
  }
});
