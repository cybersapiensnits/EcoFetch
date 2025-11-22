



let pickupChart = null;
let wasteChart = null;
let revenueChart = null;

function loadAdminStats() {
  const today = new Date().toISOString().split('T')[0];
  const allPickups = getAllPickups();
  const allCollectors = getAllCollectors();
  
  const todayPickups = allPickups.filter(p => p.date === today);
  const completedToday = todayPickups.filter(p => p.status === 'Completed');
  const totalWeight = allPickups.reduce((sum, p) => sum + p.actualWeight, 0);
  const activeCollectors = allCollectors.filter(c => c.status === 'Active').length;
  const revenue = completedToday.length * 500; // Base revenue per pickup
  
  document.getElementById('totalPickupsToday').textContent = todayPickups.length;
  document.getElementById('totalWeightToday').textContent = totalWeight.toFixed(1);
  document.getElementById('activeCollectors').textContent = activeCollectors;
  document.getElementById('revenueGenerated').textContent = '₹' + revenue.toLocaleString('en-IN');
}

function loadAllPickups() {
  const allPickups = getAllPickups();
  const pickupTable = document.getElementById('allPickupsTable');
  pickupTable.innerHTML = '';
  
  allPickups.forEach(pickup => {
    const statusBadge = {
      'Completed': '<span class="badge bg-success">✔ Completed</span>',
      'Scheduled': '<span class="badge bg-info">⏳ Scheduled</span>',
      'In Progress': '<span class="badge bg-warning">🔄 In Progress</span>'
    };
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${pickup.id}</td>
      <td>${formatDate(pickup.date)}</td>
      <td>User ${pickup.userId.substring(0, 8)}</td>
      <td>${pickup.collectorId ? 'Col ' + pickup.collectorId.substring(0, 5) : '-'}</td>
      <td>${pickup.items.join(', ')}</td>
      <td>${pickup.actualWeight || pickup.estimatedWeight} kg</td>
      <td>${pickup.pointsEarned}</td>
      <td>${statusBadge[pickup.status] || statusBadge['Scheduled']}</td>
    `;
    pickupTable.appendChild(row);
  });
}

function loadCollectors() {
  const allCollectors = getAllCollectors();
  const collectorsTable = document.getElementById('collectorsTable');
  collectorsTable.innerHTML = '';
  
  allCollectors.forEach(collector => {
    const statusBadge = collector.status === 'Active' 
      ? '<span class="badge bg-success">✅ Active</span>'
      : '<span class="badge bg-danger">❌ Inactive</span>';
    
    const ratingStars = '★'.repeat(Math.floor(collector.rating));
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${collector.name}</td>
      <td>${collector.phone}</td>
      <td>${collector.city}</td>
      <td>${collector.pickupsToday}</td>
      <td>${ratingStars} ${collector.rating}</td>
      <td>${statusBadge}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary" onclick="viewCollectorProfile('${collector.id}')">
          <i class="fas fa-eye"></i> Profile
        </button>
      </td>
    `;
    collectorsTable.appendChild(row);
  });
}

function viewCollectorProfile(collectorId) {
  const allCollectors = getAllCollectors();
  const collector = allCollectors.find(c => c.id === collectorId);
  
  if (!collector) return;
  
  const profileHTML = `
    <strong>Name:</strong> ${collector.name}<br>
    <strong>Phone:</strong> <a href="tel:${collector.phone}">${collector.phone}</a><br>
    <strong>City:</strong> ${collector.city}<br>
    <strong>Pickups Today:</strong> ${collector.pickupsToday}<br>
    <strong>Rating:</strong> ${'★'.repeat(Math.floor(collector.rating))} ${collector.rating}/5<br>
    <strong>Status:</strong> ${collector.status}<br>
  `;
  
  document.getElementById('collectorProfileContent').innerHTML = profileHTML;
  const modal = new bootstrap.Modal(document.getElementById('collectorProfileModal'));
  modal.show();
}

function loadInventory() {
  const allPickups = getAllPickups();
  const completedPickups = allPickups.filter(p => p.status === 'Completed');

  let hazardousWeight = 0;
  let recyclableWeight = 0;
  let preciousWeight = 0;
  
  completedPickups.forEach(pickup => {
    pickup.itemsScanned.forEach(item => {
      const bagColor = item.bag;
      if (bagColor === 'Red') {
        hazardousWeight += item.weight;
      } else if (bagColor === 'Green') {
        recyclableWeight += item.weight;
      } else if (bagColor === 'Blue') {
        preciousWeight += item.weight;
      }
    });
  });
  
  document.getElementById('hazardousWeight').textContent = hazardousWeight.toFixed(1);
  document.getElementById('recyclableWeight').textContent = recyclableWeight.toFixed(1);
  document.getElementById('preciousWeight').textContent = preciousWeight.toFixed(1);
}

function initializeCharts() {

  const pickupCtx = document.getElementById('pickupChart').getContext('2d');
  pickupChart = new Chart(pickupCtx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Pickups',
        data: [12, 15, 10, 18, 22, 20, 25],
        borderColor: 'var(--primary)',
        backgroundColor: 'rgba(45, 106, 79, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 5 }
        }
      }
    }
  });

  const wasteCtx = document.getElementById('wasteChart').getContext('2d');
  wasteChart = new Chart(wasteCtx, {
    type: 'doughnut',
    data: {
      labels: ['Laptops', 'Mobiles', 'TVs', 'Batteries', 'Others'],
      datasets: [{
        data: [30, 25, 15, 10, 20],
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF'
        ],
        borderColor: 'white',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });

  const revenueCtx = document.getElementById('revenueChart').getContext('2d');
  revenueChart = new Chart(revenueCtx, {
    type: 'bar',
    data: {
      labels: ['This Month', 'Next Month', 'Next Quarter'],
      datasets: [{
        label: 'Revenue (₹)',
        data: [45000, 55000, 180000],
        backgroundColor: [
          'var(--primary)',
          'var(--secondary)',
          'var(--accent)'
        ],
        borderRadius: 5,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      indexAxis: 'x',
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return '₹' + (value / 1000) + 'k';
            }
          }
        }
      }
    }
  });
}

function exportPickupsCSV() {
  const allPickups = getAllPickups();
  
  let csv = 'Pickup ID,Date,Customer,Collector,Items,Weight,Points,Status\n';
  
  allPickups.forEach(pickup => {
    csv += `"${pickup.id}","${pickup.date}","${pickup.userId}","${pickup.collectorId || '-'}","${pickup.items.join(', ')}","${pickup.actualWeight || pickup.estimatedWeight}","${pickup.pointsEarned}","${pickup.status}"\n`;
  });

  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
  element.setAttribute('download', 'ecofetch_pickups_' + new Date().toISOString().split('T')[0] + '.csv');
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  
  showToast('CSV exported successfully!', 'success');
}

function adminLogout() {
  logout();
}

function navigateToTab(tab) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
  
  document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
  event.target.closest('a').classList.add('active');
}

document.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  
  loadAdminStats();
  loadAllPickups();
  loadCollectors();
  loadInventory();
  initializeCharts();
});

