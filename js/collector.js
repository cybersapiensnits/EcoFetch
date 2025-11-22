



function loadTodaySummary() {
  const user = getCurrentUser();
  const allPickups = getAllPickups();

  const today = new Date().toISOString().split('T')[0];
  const todayPickups = allPickups.filter(p => p.collectorId === user.id && p.date === today);
  const completedToday = todayPickups.filter(p => p.status === 'Completed');
  
  const totalWeight = todayPickups.reduce((sum, p) => sum + p.actualWeight, 0);
  const earnings = completedToday.length * 75; // Base earning per pickup
  const pending = todayPickups.filter(p => p.status !== 'Completed').length;
  
  document.getElementById('completedToday').textContent = completedToday.length;
  document.getElementById('totalWeight').textContent = totalWeight.toFixed(1);
  document.getElementById('earningsToday').textContent = '₹' + earnings;
  document.getElementById('pendingPickups').textContent = pending;
}

function loadActivePickups() {
  const user = getCurrentUser();
  const allPickups = getAllPickups();

  const activePickups = allPickups.filter(p => 
    (p.collectorId === user.id || p.status === 'Scheduled') && p.status !== 'Completed'
  ).slice(0, 5);
  
  const pickupsList = document.getElementById('activePickupsList');
  pickupsList.innerHTML = '';
  
  if (activePickups.length === 0) {
    pickupsList.innerHTML = '<div class="alert alert-info">No active pickups right now.</div>';
    return;
  }
  
  activePickups.forEach((pickup, index) => {
    const pickupCard = document.createElement('div');
    pickupCard.className = 'card mb-3';
    pickupCard.innerHTML = `
      <div class="card-body">
        <div class="row">
          <div class="col-md-6">
            <h6><strong>Pickup ID:</strong> ${pickup.id}</h6>
            <p><i class="fas fa-user"></i> <strong>Customer:</strong> User ${pickup.userId}</p>
            <p><i class="fas fa-map-marker-alt"></i> <strong>Address:</strong><br>${pickup.address}</p>
          </div>
          <div class="col-md-6">
            <p><i class="fas fa-calendar"></i> <strong>Date:</strong> ${pickup.date} ${pickup.timeSlot}</p>
            <p><i class="fas fa-cube"></i> <strong>Items:</strong> ${pickup.items.join(', ')}</p>
            <p><i class="fas fa-scale-balanced"></i> <strong>Est. Weight:</strong> ${pickup.estimatedWeight} kg</p>
          </div>
        </div>
        
        <div class="row mt-3">
          <div class="col-6">
            <select class="form-select form-select-sm" onchange="updatePickupStatus('${pickup.id}', this.value)">
              <option value="${pickup.status}">${pickup.status}</option>
              <option value="Not Started">Not Started</option>
              <option value="On the Way">On the Way</option>
              <option value="Arrived">Arrived</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div class="col-6 d-flex gap-2">
            <button class="btn btn-sm btn-outline-primary flex-grow-1" onclick="showMapAlert('${pickup.address}')">
              <i class="fas fa-map"></i> Navigate
            </button>
            <button class="btn btn-sm btn-success flex-grow-1" onclick="openScanModal('${pickup.id}')">
              <i class="fas fa-barcode"></i> Scan
            </button>
          </div>
        </div>
      </div>
    `;
    pickupsList.appendChild(pickupCard);
  });
}

function updatePickupStatus(pickupId, status) {
  const allPickups = getAllPickups();
  const pickup = allPickups.find(p => p.id === pickupId);
  
  if (pickup) {
    pickup.status = status;
    savePickups(allPickups);
    showToast('Pickup status updated to: ' + status, 'success');
    loadActivePickups();
    loadTodaySummary();
  }
}

function showMapAlert(address) {
  alert('📍 Navigating to:\n' + address + '\n\nIn a real app, this would open Google Maps.');
}

let currentPickupId = null;
let scannedItems = [];

function openScanModal(pickupId) {
  currentPickupId = pickupId;
  scannedItems = [];
  document.getElementById('scannedItemsBody').innerHTML = '';
  document.getElementById('scanModalTitle').textContent = 'Scan Items - ' + pickupId;

  document.getElementById('itemType').value = '';
  document.getElementById('itemCondition').value = 'Working';
  document.getElementById('itemWeight').value = '';
  document.getElementById('itemPoints').textContent = '0';
  document.getElementById('bagColor').innerHTML = '<span class="badge bg-secondary">Select Item</span>';
  
  const modal = new bootstrap.Modal(document.getElementById('scanModal'));
  modal.show();
}

function calculateScannedItemPoints() {
  const itemType = document.getElementById('itemType').value;
  const weight = parseFloat(document.getElementById('itemWeight').value) || 0;
  
  if (!itemType || weight === 0) {
    document.getElementById('itemPoints').textContent = '0';
    return;
  }
  
  const points = calculateItemPoints(itemType, weight);
  document.getElementById('itemPoints').textContent = points;

  const bagColor = getBagColor(itemType);
  const bagColorMap = {
    'Red': 'danger',
    'Green': 'success',
    'Blue': 'info'
  };
  document.getElementById('bagColor').innerHTML = `<span class="badge bg-${bagColorMap[bagColor]}">${bagColor} Bag</span>`;
}

function addScannedItem() {
  const itemType = document.getElementById('itemType').value;
  const condition = document.getElementById('itemCondition').value;
  const weight = parseFloat(document.getElementById('itemWeight').value);
  
  if (!itemType || !weight || weight <= 0) {
    showToast('Please fill all item details', 'warning');
    return;
  }
  
  const points = calculateItemPoints(itemType, weight);
  const bagColor = getBagColor(itemType);
  
  const item = {
    type: itemType,
    weight: weight,
    condition: condition,
    bag: bagColor,
    points: points,
    id: Date.now()
  };
  
  scannedItems.push(item);

  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${item.type}</td>
    <td>${item.weight} kg</td>
    <td>${item.condition}</td>
    <td><span class="badge ${item.bag === 'Red' ? 'bg-danger' : item.bag === 'Green' ? 'bg-success' : 'bg-info'}">${item.bag}</span></td>
    <td><strong>${item.points} pts</strong></td>
    <td>
      <button class="btn btn-sm btn-danger" onclick="removeScannedItem(${item.id})">
        <i class="fas fa-trash"></i>
      </button>
    </td>
  `;
  document.getElementById('scannedItemsBody').appendChild(row);
  
  updateScanTotals();

  document.getElementById('itemType').value = '';
  document.getElementById('itemWeight').value = '';
  document.getElementById('itemCondition').value = 'Working';
  document.getElementById('itemPoints').textContent = '0';
  document.getElementById('bagColor').innerHTML = '<span class="badge bg-secondary">Select Item</span>';
}

function removeScannedItem(itemId) {
  scannedItems = scannedItems.filter(item => item.id !== itemId);

  document.getElementById('scannedItemsBody').innerHTML = '';
  scannedItems.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.type}</td>
      <td>${item.weight} kg</td>
      <td>${item.condition}</td>
      <td><span class="badge ${item.bag === 'Red' ? 'bg-danger' : item.bag === 'Green' ? 'bg-success' : 'bg-info'}">${item.bag}</span></td>
      <td><strong>${item.points} pts</strong></td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="removeScannedItem(${item.id})">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    `;
    document.getElementById('scannedItemsBody').appendChild(row);
  });
  
  updateScanTotals();
}

function updateScanTotals() {
  const totalItems = scannedItems.length;
  const totalWeight = scannedItems.reduce((sum, item) => sum + item.weight, 0);
  const totalPoints = scannedItems.reduce((sum, item) => sum + item.points, 0);
  
  document.getElementById('totalItems').textContent = totalItems;
  document.getElementById('totalWeight').textContent = totalWeight.toFixed(1);
  document.getElementById('totalPoints').textContent = totalPoints;
}

function completePickup() {
  if (scannedItems.length === 0) {
    showToast('Please scan at least one item', 'warning');
    return;
  }
  
  const allPickups = getAllPickups();
  const pickup = allPickups.find(p => p.id === currentPickupId);
  
  if (!pickup) return;

  pickup.itemsScanned = scannedItems;
  pickup.actualWeight = scannedItems.reduce((sum, item) => sum + item.weight, 0);
  pickup.pointsEarned = scannedItems.reduce((sum, item) => sum + item.points, 0);
  pickup.status = 'Completed';
  pickup.completedAt = new Date().toISOString();
  
  savePickups(allPickups);

  const allUsers = getAllUsers();
  const user = allUsers.find(u => u.id === pickup.userId);
  if (user) {
    user.points += pickup.pointsEarned;
    user.wasteRecycled += pickup.actualWeight;
    saveUsers(allUsers);
  }

  const currentUser = getCurrentUser();
  if (currentUser.type === 'collector') {
    currentUser.earningsToday = (parseInt(currentUser.earningsToday || 0) || 0) + 75;
    updateCurrentUser(currentUser);
  }
  
  showToast('✓ Pickup completed! ' + pickup.pointsEarned + ' points awarded to user.', 'success');

  const modal = bootstrap.Modal.getInstance(document.getElementById('scanModal'));
  modal.hide();
  
  setTimeout(() => {
    loadActivePickups();
    loadTodaySummary();
  }, 500);
}

document.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  const user = getCurrentUser();

  if (user.type !== 'collector' && user.type !== 'user') {

  }

  document.getElementById('collectorName').textContent = user.name;
  
  loadTodaySummary();
  loadActivePickups();

  setInterval(() => {
    loadTodaySummary();
    loadActivePickups();
  }, 30000);
});

