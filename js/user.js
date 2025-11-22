



function loadUserStats() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const userNameElement = document.getElementById('userName');
  if (userNameElement) {
    userNameElement.textContent = user.name;
  }

  document.getElementById('totalPoints').textContent = user.points.toLocaleString('en-IN');
  document.getElementById('ecoRank').textContent = user.rank || 'Bronze';
  document.getElementById('wasteRecycled').textContent = user.wasteRecycled || '0';
  document.getElementById('monthlyStreak').textContent = user.streak || '0';

  const allUsers = getAllUsers();
  const userRank = allUsers.filter(u => u.points > user.points).length + 1;
  document.getElementById('rankNumber').textContent = '#' + userRank;

  const currentUserData = allUsers.find(u => u.id === user.id);
  if (currentUserData) {
    document.getElementById('rankCity').textContent = currentUserData.city;
  }
}

function handleSchedulePickup(event) {
  event.preventDefault();

  const user = getCurrentUser();
  const date = document.getElementById('pickupDate').value;
  const timeSlot = document.getElementById('timeSlot').value;
  const address = document.getElementById('address').value;
  const weight = document.getElementById('estimatedWeight').value;

  const itemCheckboxes = document.querySelectorAll('input[name="items"]:checked');
  const items = Array.from(itemCheckboxes).map(cb => cb.value);

  if (!date || !timeSlot || !address || !weight || items.length === 0) {
    showToast('Please fill all required fields', 'warning');
    return;
  }

  const pickupId = 'ECO' + Date.now().toString().slice(-10);

  const pickup = {
    id: pickupId,
    userId: user.id,
    collectorId: null,
    date: date,
    timeSlot: timeSlot,
    address: address,
    items: items,
    estimatedWeight: parseFloat(weight),
    actualWeight: 0,
    itemsScanned: [],
    status: 'Scheduled',
    pointsEarned: 0,
    photos: [],
    signature: null,
    completedAt: null
  };

  const allPickups = getAllPickups();
  allPickups.push(pickup);
  savePickups(allPickups);

  showToast('✓ Pickup scheduled successfully! ID: ' + pickupId, 'success');

  document.getElementById('schedulePickupForm').reset();

  loadPickupHistory();
}

function loadPickupHistory() {
  const user = getCurrentUser();
  const allPickups = getAllPickups();
  const userPickups = allPickups.filter(p => p.userId === user.id);

  const historyTable = document.getElementById('pickupHistory');
  historyTable.innerHTML = '';

  if (userPickups.length === 0) {
    historyTable.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No pickups yet. Schedule your first pickup!</td></tr>';
    return;
  }

  userPickups.forEach(pickup => {
    const statusBadge = {
      'Completed': '<span class="badge bg-success">✔ Completed</span>',
      'Scheduled': '<span class="badge bg-info">📅 Scheduled</span>',
      'In Progress': '<span class="badge bg-warning">🔄 In Progress</span>'
    };

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${pickup.date}</strong></td>
      <td>${pickup.items.join(', ')}</td>
      <td>${statusBadge[pickup.status] || statusBadge['Scheduled']}</td>
      <td>${pickup.pointsEarned > 0 ? '<span class="badge bg-success">+' + pickup.pointsEarned + ' pts</span>' : '-'}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary" onclick="viewPickupDetails('${pickup.id}')">
          <i class="fas fa-eye"></i> View
        </button>
      </td>
    `;
    historyTable.appendChild(row);
  });
}

function viewPickupDetails(pickupId) {
  const allPickups = getAllPickups();
  const pickup = allPickups.find(p => p.id === pickupId);

  if (!pickup) return;

  const detailsHTML = `
    <strong>Pickup ID:</strong> ${pickup.id}<br>
    <strong>Date:</strong> ${formatDate(pickup.date)}<br>
    <strong>Time Slot:</strong> ${pickup.timeSlot}<br>
    <strong>Address:</strong> ${pickup.address}<br>
    <strong>Items:</strong> ${pickup.items.join(', ')}<br>
    <strong>Estimated Weight:</strong> ${pickup.estimatedWeight} kg<br>
    <strong>Actual Weight:</strong> ${pickup.actualWeight > 0 ? pickup.actualWeight + ' kg' : 'Not collected yet'}<br>
    <strong>Status:</strong> ${pickup.status}<br>
    <strong>Points Earned:</strong> ${pickup.pointsEarned}<br>
    ${pickup.itemsScanned.length > 0 ? '<strong>Items Scanned:</strong><br>' + pickup.itemsScanned.map(item => `• ${item.type}: ${item.weight}kg (${item.points} pts)`).join('<br>') : ''}
  `;

  document.getElementById('pickupDetailsContent').innerHTML = detailsHTML;
  const modal = new bootstrap.Modal(document.getElementById('pickupDetailsModal'));
  modal.show();
}

function loadLeaderboard() {
  const allUsers = getAllUsers();
  const filterCity = document.getElementById('cityFilter')?.value || 'all';
  const user = getCurrentUser();

  let filteredUsers = allUsers;
  if (filterCity !== 'all') {
    filteredUsers = allUsers.filter(u => u.city === filterCity);
  }

  const sortedUsers = filteredUsers.sort((a, b) => b.points - a.points);
  const leaderboardTable = document.getElementById('leaderboardTable');
  leaderboardTable.innerHTML = '';

  sortedUsers.forEach((leaderboardUser, index) => {
    const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅';
    const isCurrentUser = leaderboardUser.id === user.id;
    const rowClass = isCurrentUser ? 'table-warning' : '';

    const row = document.createElement('tr');
    row.className = rowClass;
    row.innerHTML = `
      <td><strong>${medal} #${index + 1}</strong></td>
      <td>${leaderboardUser.name}${isCurrentUser ? ' <span class="badge bg-info">You</span>' : ''}</td>
      <td>${leaderboardUser.city}</td>
      <td><strong>${leaderboardUser.points.toLocaleString('en-IN')}</strong></td>
      <td>${leaderboardUser.badges.map(b => `<span class="badge bg-secondary">${b}</span>`).join(' ')}</td>
    `;
    leaderboardTable.appendChild(row);
  });
}

function loadRewards() {
  const user = getCurrentUser();

  document.getElementById('availablePoints').textContent = user.points.toLocaleString('en-IN');

  document.querySelectorAll('.reward-card').forEach(card => {
    card.addEventListener('click', function() {
      const rewardType = this.dataset.reward;
      const pointsCost = parseInt(this.dataset.cost);
      redeemReward(rewardType, pointsCost, this.dataset.name);
    });
  });
}

function redeemReward(rewardType, pointsCost, rewardName) {
  const user = getCurrentUser();

  if (user.points < pointsCost) {
    showToast('✖ Not enough points! You need ' + pointsCost + ' points.', 'error');
    return;
  }

  user.points -= pointsCost;
  updateCurrentUser(user);

  const allUsers = getAllUsers();
  const userIndex = allUsers.findIndex(u => u.id === user.id);
  if (userIndex >= 0) {
    allUsers[userIndex] = user;
    saveUsers(allUsers);
  }

  const redemptions = JSON.parse(localStorage.getItem('ecofetch_redemptions') || '[]');
  redemptions.push({
    userId: user.id,
    rewardType: rewardType,
    rewardName: rewardName,
    pointsSpent: pointsCost,
    date: new Date().toISOString()
  });
  localStorage.setItem('ecofetch_redemptions', JSON.stringify(redemptions));

  showToast('🎁 Reward redeemed! ' + pointsCost + ' points deducted.', 'success');

  loadUserStats();
  loadRewards();
}

function filterLeaderboard() {
  loadLeaderboard();
}

function userLogout() {
  logout();
}

document.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  loadUserStats();
  loadPickupHistory();
  loadLeaderboard();
  loadRewards();

  document.getElementById('pickupDate').min = new Date().toISOString().split('T')[0];

  const allUsers = getAllUsers();
  const cities = [...new Set(allUsers.map(u => u.city))];
  const cityFilter = document.getElementById('cityFilter');
  if (cityFilter) {
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      cityFilter.appendChild(option);
    });
  }
});

