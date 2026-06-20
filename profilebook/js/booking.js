// Booking Module JavaScript - Sprint II

let currentVehicle = null;
let bookingData = {
    vehicleId: null,
    startDate: null,
    endDate: null,
    duration: 1,
    baseRate: 0,
    insurance: false,
    helmet: false,
    delivery: false,
    totalAmount: 0
};

// Initialize booking page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Booking module initialized');
    
    // Load vehicle data from URL parameters
    loadVehicleFromURL();
    
    // Set minimum date to today
    setMinimumDates();
    
    // Initialize event listeners
    initializeBookingEventListeners();
    
    // Calculate initial total
    calculateTotal();
});

// Load vehicle data from URL parameters
function loadVehicleFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const vehicleId = urlParams.get('vehicleId');
    
    if (vehicleId) {
        // Find vehicle in the vehicles array
        currentVehicle = vehicles.find(v => v.id == vehicleId);
        if (currentVehicle) {
            updateVehicleDetails(currentVehicle);
            bookingData.vehicleId = currentVehicle.id;
            bookingData.baseRate = currentVehicle.dailyRate;
        }
    } else {
        // Default vehicle for demo
        currentVehicle = vehicles[0];
        updateVehicleDetails(currentVehicle);
        bookingData.vehicleId = currentVehicle.id;
        bookingData.baseRate = currentVehicle.dailyRate;
    }
}

// Update vehicle details in the form
function updateVehicleDetails(vehicle) {
    document.getElementById('vehicleName').textContent = `${vehicle.brand} ${vehicle.model}`;
    document.getElementById('vehicleType').textContent = vehicle.type;
    document.getElementById('vehicleRate').textContent = `₹${vehicle.dailyRate}/day`;
    document.getElementById('vehicleFeatures').textContent = vehicle.features;
    document.getElementById('vehicleImage').src = vehicle.image;
    
    // Update summary
    document.getElementById('summaryVehicle').textContent = `${vehicle.brand} ${vehicle.model}`;
}

// Set minimum dates for date inputs
function setMinimumDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('startDate').min = today;
    document.getElementById('endDate').min = today;
}

// Initialize booking event listeners
function initializeBookingEventListeners() {
    // Date change events
    document.getElementById('startDate').addEventListener('change', updateEndDate);
    document.getElementById('endDate').addEventListener('change', calculateDuration);
    
    // Duration change
    document.getElementById('rentalDuration').addEventListener('change', updateDatesFromDuration);
    
    // Additional services
    document.getElementById('insurance').addEventListener('change', calculateTotal);
    document.getElementById('helmet').addEventListener('change', calculateTotal);
    document.getElementById('delivery').addEventListener('change', calculateTotal);
    
    // Form submission
    document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmission);
}

// Update end date based on start date and duration
function updateEndDate() {
    const startDate = new Date(document.getElementById('startDate').value);
    const duration = parseInt(document.getElementById('rentalDuration').value);
    
    if (startDate && duration) {
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + duration - 1);
        
        document.getElementById('endDate').value = endDate.toISOString().split('T')[0];
        calculateDuration();
    }
}

// Update dates based on duration selection
function updateDatesFromDuration() {
    const startDate = document.getElementById('startDate').value;
    const duration = parseInt(document.getElementById('rentalDuration').value);
    
    if (startDate && duration) {
        const start = new Date(startDate);
        const end = new Date(start);
        end.setDate(end.getDate() + duration - 1);
        
        document.getElementById('endDate').value = end.toISOString().split('T')[0];
        calculateDuration();
    }
}

// Calculate duration between start and end dates
function calculateDuration() {
    const startDate = new Date(document.getElementById('startDate').value);
    const endDate = new Date(document.getElementById('endDate').value);
    
    if (startDate && endDate && endDate >= startDate) {
        const diffTime = Math.abs(endDate - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        bookingData.duration = diffDays;
        bookingData.startDate = startDate;
        bookingData.endDate = endDate;
        
        // Update duration dropdown
        document.getElementById('rentalDuration').value = diffDays;
        
        // Update summary
        document.getElementById('summaryDuration').textContent = `${diffDays} Day${diffDays > 1 ? 's' : ''}`;
        
        calculateTotal();
    }
}

// Calculate total amount
function calculateTotal() {
    const baseRate = bookingData.baseRate;
    const duration = bookingData.duration;
    const insurance = document.getElementById('insurance').checked;
    const helmet = document.getElementById('helmet').checked;
    const delivery = document.getElementById('delivery').checked;
    
    // Calculate base amount
    const baseAmount = baseRate * duration;
    
    // Calculate additional services
    const insuranceCost = insurance ? 50 * duration : 0;
    const helmetCost = helmet ? 20 * duration : 0;
    const deliveryCost = delivery ? 100 : 0;
    
    // Calculate total
    const total = baseAmount + insuranceCost + helmetCost + deliveryCost;
    
    // Update booking data
    bookingData.insurance = insurance;
    bookingData.helmet = helmet;
    bookingData.delivery = delivery;
    bookingData.totalAmount = total;
    
    // Update summary display
    updateSummaryDisplay(baseAmount, insuranceCost, helmetCost, deliveryCost, total);
}

// Update summary display
function updateSummaryDisplay(baseAmount, insuranceCost, helmetCost, deliveryCost, total) {
    document.getElementById('summaryBaseRate').textContent = `₹${baseAmount}`;
    document.getElementById('summaryInsurance').textContent = `₹${insuranceCost}`;
    document.getElementById('summaryHelmet').textContent = `₹${helmetCost}`;
    document.getElementById('summaryDelivery').textContent = `₹${deliveryCost}`;
    document.getElementById('summaryTotal').textContent = `₹${total}`;
}

// Handle booking form submission
function handleBookingSubmission(event) {
    event.preventDefault();
    
    // Validate form
    if (!validateBookingForm()) {
        return;
    }
    
    // Collect form data
    const formData = {
        vehicleId: bookingData.vehicleId,
        vehicleName: document.getElementById('vehicleName').textContent,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        duration: bookingData.duration,
        pickupTime: document.getElementById('pickupTime').value,
        customerName: document.getElementById('customerName').value,
        customerPhone: document.getElementById('customerPhone').value,
        customerEmail: document.getElementById('customerEmail').value,
        customerLicense: document.getElementById('customerLicense').value,
        pickupLocation: document.getElementById('pickupLocation').value,
        dropLocation: document.getElementById('dropLocation').value,
        insurance: bookingData.insurance,
        helmet: bookingData.helmet,
        delivery: bookingData.delivery,
        totalAmount: bookingData.totalAmount
    };
    
    // Store booking data for payment page
    localStorage.setItem('bookingData', JSON.stringify(formData));
    
    // Show success message
    showAlert('Booking details saved! Redirecting to payment...', 'success');
    
    // Redirect to payment page
    setTimeout(() => {
        window.location.href = 'payment.html';
    }, 2000);
}

// Validate booking form
function validateBookingForm() {
    const requiredFields = [
        'startDate', 'endDate', 'customerName', 'customerPhone', 
        'customerEmail', 'customerLicense', 'pickupLocation', 'dropLocation'
    ];
    
    for (let field of requiredFields) {
        const element = document.getElementById(field);
        if (!element.value.trim()) {
            showAlert(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`, 'danger');
            element.focus();
            return false;
        }
    }
    
    // Validate dates
    const startDate = new Date(document.getElementById('startDate').value);
    const endDate = new Date(document.getElementById('endDate').value);
    
    if (endDate < startDate) {
        showAlert('End date cannot be before start date', 'danger');
        return false;
    }
    
    // Validate terms acceptance
    if (!document.getElementById('termsCheck').checked) {
        showAlert('Please accept the terms and conditions', 'danger');
        return false;
    }
    
    return true;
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