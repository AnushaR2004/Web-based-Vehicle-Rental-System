// VehicleRent Main JavaScript

// Global variables
let vehicles = [];
let currentUser = null;
let currentView = 'list'; // 'list' or 'card'

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('VehicleRent application initialized');
    
    // Load sample data
    loadSampleVehicles();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Check if user is logged in
    checkLoginStatus();
});

// Sample vehicle data
function loadSampleVehicles() {
    vehicles = [
        {
            id: 1,
            type: '2-wheeler',
            brand: 'Honda',
            model: 'Activa',
            condition: 'Good',
            mileage: 15000,
            features: 'Fuel efficient, Easy to ride',
            dailyRate: 300,
            image: 'images/activa.jpg',
            available: true
        },
        {
            id: 2,
            type: '4-wheeler',
            brand: 'Maruti',
            model: 'Swift',
            condition: 'Excellent',
            mileage: 25000,
            features: 'AC, Power steering, Music system',
            dailyRate: 800,
            image: 'images/swift.jpg',
            available: true
        },
        {
            id: 3,
            type: '2-wheeler',
            brand: 'Bajaj',
            model: 'Pulsar',
            condition: 'Good',
            mileage: 20000,
            features: 'Sporty, High performance',
            dailyRate: 400,
            image: 'images/pulsar.jpg',
            available: true
        }
    ];
}

// Initialize event listeners
function initializeEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterVehicles);
    }
    
    // Filter functionality
    const filterType = document.getElementById('filterType');
    if (filterType) {
        filterType.addEventListener('change', filterVehicles);
    }
    
    // View toggle
    const viewToggle = document.getElementById('viewToggle');
    if (viewToggle) {
        viewToggle.addEventListener('click', toggleView);
    }
    
    // Clear filters
    const clearFilters = document.getElementById('clearFilters');
    if (clearFilters) {
        clearFilters.addEventListener('click', clearAllFilters);
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

// Filter vehicles based on search criteria - Enhanced for Sprint II
function filterVehicles() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const filterType = document.getElementById('filterType')?.value || '';
    const filterCondition = document.getElementById('filterCondition')?.value || '';
    const filterPrice = document.getElementById('filterPrice')?.value || '';
    const filterMileage = document.getElementById('filterMileage')?.value || '';
    
    const filteredVehicles = vehicles.filter(vehicle => {
        const matchesSearch = vehicle.brand.toLowerCase().includes(searchTerm) ||
                            vehicle.model.toLowerCase().includes(searchTerm) ||
                            vehicle.features.toLowerCase().includes(searchTerm);
        
        const matchesType = !filterType || vehicle.type === filterType;
        const matchesCondition = !filterCondition || vehicle.condition === filterCondition;
        const matchesPrice = !filterPrice || vehicle.dailyRate <= parseInt(filterPrice);
        const matchesMileage = !filterMileage || vehicle.mileage <= parseInt(filterMileage);
        
        return matchesSearch && matchesType && matchesCondition && matchesPrice && matchesMileage;
    });
    
    displayVehicles(filteredVehicles);
    updateResultCount(filteredVehicles.length);
    
    // Show no results message if no vehicles found
    const noResults = document.getElementById('noResults');
    if (noResults) {
        noResults.style.display = filteredVehicles.length === 0 ? 'block' : 'none';
    }
}

// Display vehicles in list or card view
function displayVehicles(vehiclesToShow = vehicles) {
    const container = document.getElementById('vehicleList');
    if (!container) return;
    
    container.innerHTML = '';
    
    vehiclesToShow.forEach(vehicle => {
        const vehicleElement = createVehicleElement(vehicle);
        container.appendChild(vehicleElement);
    });
}

// Create vehicle element based on current view
function createVehicleElement(vehicle) {
    if (currentView === 'card') {
        return createVehicleCard(vehicle);
    } else {
        return createVehicleListItem(vehicle);
    }
}

// Create vehicle card
function createVehicleCard(vehicle) {
    const div = document.createElement('div');
    div.className = 'col-md-4 mb-4';
    div.innerHTML = `
        <div class="card vehicle-card">
            <img src="${vehicle.image}" class="card-img-top" alt="${vehicle.brand} ${vehicle.model}">
            <div class="card-body">
                <h5 class="card-title">${vehicle.brand} ${vehicle.model}</h5>
                <p class="card-text">
                    <span class="badge bg-primary">${vehicle.type}</span>
                    <span class="badge bg-secondary">${vehicle.condition}</span>
                </p>
                <p class="card-text">${vehicle.features}</p>
                <p class="card-text">
                    <strong>₹${vehicle.dailyRate}/day</strong>
                </p>
                <button class="btn btn-success btn-sm" onclick="bookVehicle(${vehicle.id})">
                    Book Now
                </button>
            </div>
        </div>
    `;
    return div;
}

// Create vehicle list item
function createVehicleListItem(vehicle) {
    const div = document.createElement('div');
    div.className = 'col-12 mb-3';
    div.innerHTML = `
        <div class="card">
            <div class="row g-0">
                <div class="col-md-3">
                    <img src="${vehicle.image}" class="img-fluid rounded-start" alt="${vehicle.brand} ${vehicle.model}">
                </div>
                <div class="col-md-9">
                    <div class="card-body">
                        <div class="row">
                            <div class="col-md-8">
                                <h5 class="card-title">${vehicle.brand} ${vehicle.model}</h5>
                                <p class="card-text">${vehicle.features}</p>
                                <p class="card-text">
                                    <span class="badge bg-primary">${vehicle.type}</span>
                                    <span class="badge bg-secondary">${vehicle.condition}</span>
                                    <span class="badge bg-info">${vehicle.mileage} km</span>
                                </p>
                            </div>
                            <div class="col-md-4 text-end">
                                <h4 class="text-primary">₹${vehicle.dailyRate}/day</h4>
                                <button class="btn btn-success" onclick="bookVehicle(${vehicle.id})">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    return div;
}

// Toggle between list and card view
function toggleView() {
    currentView = currentView === 'list' ? 'card' : 'list';
    const container = document.getElementById('vehicleList');
    if (container) {
        container.className = currentView === 'card' ? 'row' : 'col-12';
    }
    displayVehicles();
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    
    // Simple validation (in real app, this would be API call)
    if (username && password) {
        currentUser = { username, role };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showAlert('Login successful!', 'success');
        
        // Redirect based on role
        if (role === 'owner') {
            window.location.href = 'owner_dashboard.html';
        } else {
            window.location.href = 'vehicles.html';
        }
    } else {
        showAlert('Please fill all fields', 'danger');
    }
}

// Handle registration
function handleRegister(event) {
    event.preventDefault();
    
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const role = document.getElementById('regRole').value;
    
    if (username && email && password) {
        showAlert('Registration successful! Please login.', 'success');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    } else {
        showAlert('Please fill all fields', 'danger');
    }
}

// Book vehicle - Enhanced for Sprint II
function bookVehicle(vehicleId) {
    if (!currentUser) {
        showAlert('Please login to book a vehicle', 'warning');
        return;
    }
    
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
        // Redirect to booking page with vehicle details
        window.location.href = `booking.html?vehicleId=${vehicle.id}`;
    }
}

// Check login status
function checkLoginStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        updateNavigation();
    }
}

// Update navigation based on login status
function updateNavigation() {
    const nav = document.querySelector('.navbar-nav');
    if (nav && currentUser) {
        const userItem = document.createElement('li');
        userItem.className = 'nav-item';
        userItem.innerHTML = `
            <a class="nav-link" href="#" onclick="logout()">
                Logout (${currentUser.username})
            </a>
        `;
        nav.appendChild(userItem);
    }
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = 'index.html';
}

// Show alert message
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }
}

// Clear all filters
function clearAllFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('filterType').value = '';
    document.getElementById('filterCondition').value = '';
    document.getElementById('filterPrice').value = '';
    document.getElementById('filterMileage').value = '';
    
    displayVehicles();
    updateResultCount(vehicles.length);
    
    // Hide no results message
    const noResults = document.getElementById('noResults');
    if (noResults) {
        noResults.style.display = 'none';
    }
    
    showAlert('All filters cleared', 'info');
}

// Update result count
function updateResultCount(count) {
    const resultCount = document.getElementById('resultCount');
    if (resultCount) {
        resultCount.textContent = `Showing ${count} vehicles`;
    }
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
} 