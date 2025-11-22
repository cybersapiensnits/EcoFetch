



function initializeMockData() {
  if (!localStorage.getItem('ecofetch_initialized')) {

    const mockUsers = [
      { id: 'user001', name: 'Priya Sharma', city: 'Chennai', points: 8950, wasteRecycled: 67.5, streak: 12, badges: ['Eco Warrior', '3 Month Streak'] },
      { id: 'user002', name: 'Arun Kumar', city: 'Bangalore', points: 8450, wasteRecycled: 62.3, streak: 10, badges: ['First Timer', 'Battery Hero'] },
      { id: 'user003', name: 'Neha Patel', city: 'Mumbai', points: 7980, wasteRecycled: 58.9, streak: 8, badges: ['Eco Warrior'] },
      { id: 'user004', name: 'Rajesh Singh', city: 'Delhi', points: 7650, wasteRecycled: 55.2, streak: 7, badges: ['3 Month Streak'] },
      { id: 'user005', name: 'Anjali Gupta', city: 'Chennai', points: 7340, wasteRecycled: 52.1, streak: 6, badges: ['First Timer'] },
      { id: 'user006', name: 'Vikram Reddy', city: 'Hyderabad', points: 6890, wasteRecycled: 48.5, streak: 5, badges: ['Battery Hero'] },
      { id: 'user007', name: 'Pooja Mehta', city: 'Pune', points: 6450, wasteRecycled: 44.3, streak: 4, badges: ['Eco Warrior'] },
      { id: 'user008', name: 'Rohit Verma', city: 'Bangalore', points: 6120, wasteRecycled: 41.2, streak: 3, badges: ['First Timer'] },
      { id: 'user009', name: 'Sneha Das', city: 'Kolkata', points: 5890, wasteRecycled: 39.1, streak: 2, badges: [] },
      { id: 'user010', name: 'Arjun Nair', city: 'Kochi', points: 5670, wasteRecycled: 37.5, streak: 2, badges: ['Battery Hero'] },
      { id: 'user011', name: 'Divya Iyer', city: 'Chennai', points: 5450, wasteRecycled: 35.8, streak: 1, badges: [] },
      { id: 'user012', name: 'Siddharth Joshi', city: 'Mumbai', points: 5230, wasteRecycled: 34.2, streak: 1, badges: [] },
      { id: 'user013', name: 'Kavya Nambiar', city: 'Delhi', points: 5010, wasteRecycled: 32.6, streak: 1, badges: ['3 Month Streak'] },
      { id: 'user014', name: 'Nikhil Rao', city: 'Bangalore', points: 4890, wasteRecycled: 31.2, streak: 0, badges: [] },
      { id: 'user015', name: 'Meera Khanna', city: 'Pune', points: 4670, wasteRecycled: 29.5, streak: 0, badges: ['First Timer'] },
      { id: 'user016', name: 'Harsh Malhotra', city: 'Delhi', points: 4450, wasteRecycled: 28.1, streak: 0, badges: [] },
      { id: 'user017', name: 'Ritika Sinha', city: 'Kolkata', points: 4230, wasteRecycled: 26.4, streak: 0, badges: [] },
      { id: 'user018', name: 'Sameer Khan', city: 'Hyderabad', points: 4010, wasteRecycled: 24.8, streak: 0, badges: [] },
      { id: 'user019', name: 'Zara Desai', city: 'Mumbai', points: 3890, wasteRecycled: 23.5, streak: 0, badges: [] },
      { id: 'user020', name: 'Varun Ahuja', city: 'Chennai', points: 3670, wasteRecycled: 22.1, streak: 0, badges: [] }
    ];

    const mockPickups = [
      { 
        id: 'ECO2025112201', userId: 'user001', collectorId: 'col001', date: '2025-11-20', timeSlot: 'Morning 9-12', 
        address: '45/B, T. Nagar, Chennai', items: ['Laptop', 'Mobile'], estimatedWeight: 5, actualWeight: 4.8, 
        itemsScanned: [
          { type: 'Laptop', weight: 3, condition: 'Broken', bag: 'Blue', points: 45 },
          { type: 'Mobile', weight: 1.8, condition: 'Working', bag: 'Blue', points: 22 }
        ],
        status: 'Completed', pointsEarned: 67, completedAt: '2025-11-20T10:30:00'
      },
      {
        id: 'ECO2025112202', userId: 'user001', collectorId: 'col002', date: '2025-11-18', timeSlot: 'Afternoon 12-3',
        address: '45/B, T. Nagar, Chennai', items: ['TV', 'Cables'], estimatedWeight: 12, actualWeight: 11.5,
        itemsScanned: [
          { type: 'Television', weight: 10, condition: 'Broken', bag: 'Blue', points: 130 },
          { type: 'Cables', weight: 1.5, condition: 'Parts Only', bag: 'Green', points: 15 }
        ],
        status: 'Completed', pointsEarned: 145, completedAt: '2025-11-18T14:15:00'
      },
      {
        id: 'ECO2025112203', userId: 'user001', collectorId: 'col001', date: '2025-11-16', timeSlot: 'Evening 3-6',
        address: '45/B, T. Nagar, Chennai', items: ['Battery', 'Keyboard'], estimatedWeight: 3, actualWeight: 2.9,
        itemsScanned: [
          { type: 'Battery (Lithium)', weight: 1.5, condition: 'Broken', bag: 'Red', points: 60 },
          { type: 'Keyboard', weight: 1.4, condition: 'Working', bag: 'Green', points: 14 }
        ],
        status: 'Completed', pointsEarned: 74, completedAt: '2025-11-16T16:45:00'
      },
      {
        id: 'ECO2025112204', userId: 'user005', collectorId: 'col003', date: '2025-11-21', timeSlot: 'Morning 9-12',
        address: '123, White Field, Bangalore', items: ['Printer', 'Monitor'], estimatedWeight: 18, actualWeight: 17.2,
        itemsScanned: [
          { type: 'Printer', weight: 8, condition: 'Working', bag: 'Blue', points: 80 },
          { type: 'Monitor', weight: 9.2, condition: 'Broken', bag: 'Blue', points: 120 }
        ],
        status: 'Completed', pointsEarned: 200, completedAt: '2025-11-21T11:00:00'
      },
      {
        id: 'ECO2025112205', userId: 'user002', collectorId: 'col001', date: '2025-11-22', timeSlot: 'Morning 9-12',
        address: '456, Indiranagar, Bangalore', items: ['Laptop', 'Mouse'], estimatedWeight: 4, actualWeight: 0,
        itemsScanned: [], status: 'Scheduled', pointsEarned: 0
      },
      {
        id: 'ECO2025112206', userId: 'user003', collectorId: 'col002', date: '2025-11-22', timeSlot: 'Afternoon 12-3',
        address: '789, Bandra, Mumbai', items: ['Mobile', 'Headphones'], estimatedWeight: 2, actualWeight: 0,
        itemsScanned: [], status: 'Scheduled', pointsEarned: 0
      }
    ];

    const mockCollectors = [
      { id: 'col001', name: 'Kumar Sharma', phone: '9876543210', city: 'Chennai', pickupsToday: 6, rating: 4.8, status: 'Active' },
      { id: 'col002', name: 'Suresh Patel', phone: '9876543211', city: 'Chennai', pickupsToday: 4, rating: 4.6, status: 'Active' },
      { id: 'col003', name: 'Vijay Singh', phone: '9876543212', city: 'Bangalore', pickupsToday: 5, rating: 4.9, status: 'Active' },
      { id: 'col004', name: 'Ramesh Kumar', phone: '9876543213', city: 'Mumbai', pickupsToday: 3, rating: 4.5, status: 'Active' },
      { id: 'col005', name: 'Prakash Reddy', phone: '9876543214', city: 'Delhi', pickupsToday: 7, rating: 4.7, status: 'Active' }
    ];

    localStorage.setItem('ecofetch_users', JSON.stringify(mockUsers));
    localStorage.setItem('ecofetch_pickups', JSON.stringify(mockPickups));
    localStorage.setItem('ecofetch_collectors', JSON.stringify(mockCollectors));
    localStorage.setItem('ecofetch_redemptions', JSON.stringify([]));
    localStorage.setItem('ecofetch_initialized', 'true');
    console.log('Mock data initialized');
  }
}

function getCurrentUser() {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

function checkAuth() {
  const user = getCurrentUser();
  if (!user && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('index.html')) {
    window.location.href = 'login.html';
  }
  return user;
}

function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

function getAllUsers() {
  const users = localStorage.getItem('ecofetch_users');
  return users ? JSON.parse(users) : [];
}

function getAllPickups() {
  const pickups = localStorage.getItem('ecofetch_pickups');
  return pickups ? JSON.parse(pickups) : [];
}

function getAllCollectors() {
  const collectors = localStorage.getItem('ecofetch_collectors');
  return collectors ? JSON.parse(collectors) : [];
}

function savePickups(pickups) {
  localStorage.setItem('ecofetch_pickups', JSON.stringify(pickups));
}

function saveUsers(users) {
  localStorage.setItem('ecofetch_users', JSON.stringify(users));
}

function updateCurrentUser(userData) {
  localStorage.setItem('currentUser', JSON.stringify(userData));
}

function showToast(message, type = 'success') {
  const toastId = 'toast_' + Date.now();
  const toastHTML = `
    <div id="${toastId}" class="toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'warning'} border-0" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">
          ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  `;
  
  const toastContainer = document.querySelector('.toast-container');
  if (toastContainer) {
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    setTimeout(() => toastElement.remove(), 5000);
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function calculateEcoRank(points) {
  if (points >= 5000) return 'Platinum';
  if (points >= 3000) return 'Gold';
  if (points >= 1000) return 'Silver';
  return 'Bronze';
}

function getRankBadge(rank) {
  if (rank <= 10) return '🥇';
  if (rank <= 50) return '🥈';
  if (rank <= 100) return '🥉';
  return '🏅';
}

function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 50);
  let current = start;
  
  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString('en-IN');
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(current).toLocaleString('en-IN');
    }
  }, 50);
}

function calculateItemPoints(itemType, weight) {
  const basePoints = 10;
  const multipliers = {
    'Laptop': 1.5,
    'Mobile Phone': 1.2,
    'Television': 1.3,
    'Battery (Lithium)': 2.0,
    'Battery (Lead)': 2.0,
    'PCB Board': 2.5,
    'Cables': 1.0,
    'Keyboard': 1.0,
    'Mouse': 1.0,
    'Monitor': 1.3,
    'Printer': 1.2,
    'Other': 1.0
  };
  
  const multiplier = multipliers[itemType] || 1.0;
  return Math.round(weight * basePoints * multiplier);
}

function getBagColor(itemType) {
  const hazardous = ['Battery (Lithium)', 'Battery (Lead)'];
  const precious = ['PCB Board', 'Laptop', 'Mobile Phone'];
  const recyclable = ['Cables', 'Keyboard', 'Mouse', 'Printer', 'Other'];
  
  if (hazardous.includes(itemType)) return 'Red';
  if (precious.includes(itemType)) return 'Blue';
  return 'Green';
}

document.addEventListener('DOMContentLoaded', function() {
  initializeMockData();

  if (!document.querySelector('.toast-container')) {
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    document.body.appendChild(toastContainer);
  }
  
  console.log('EcoFetch initialized');
});

