// Populate performance table from JSON file
fetch('js/performance.json')
  .then(r => r.json())
  .then(rows => {
    const tbody = document.getElementById('perfRows');
    if (!tbody) return;
    rows.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="py-3 font-medium text-slate-800">${r.month}</td>
        <td>${r.return}</td>
        <td>${r.max_dd}</td>
        <td>${r.win_rate}</td>
        <td class="text-slate-500">${r.notes || ''}</td>
      `;
      tbody.appendChild(tr);
    });
  })
  .catch(() => {});
