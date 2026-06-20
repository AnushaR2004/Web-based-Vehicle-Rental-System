// Payment Module JavaScript - Sprint II

let bookingData = null;
let paymentMethod = 'credit';

// Initialize payment page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Payment module initialized');
    
    // Load booking data from localStorage
    loadBookingData();
    
    // Initialize payment method selection
    initializePaymentMethods();
    
    // Initialize form validation
    initializeFormValidation();
});

// Load booking data from localStorage
function loadBookingData() {
    const storedData = localStorage.getItem('bookingData');
    if (storedData) {
        bookingData = JSON.parse(storedData);
        displayBookingSummary();
        displayTotalAmount();
    } else {
        showAlert('No booking data found. Please go back to booking page.', 'danger');
        setTimeout(() => {
            window.location.href = 'booking.html';
        }, 2000);
    }
}

// Display booking summary
function displayBookingSummary() {
    const summaryDiv = document.getElementById('paymentSummary');
    if (summaryDiv && bookingData) {
        summaryDiv.innerHTML = `
            <div class="row mb-2">
                <div class="col-6"><strong>Vehicle:</strong></div>
                <div class="col-6">${bookingData.vehicleName}</div>
            </div>
            <div class="row mb-2">
                <div class="col-6"><strong>Duration:</strong></div>
                <div class="col-6">${bookingData.duration} Day${bookingData.duration > 1 ? 's' : ''}</div>
            </div>
            <div class="row mb-2">
                <div class="col-6"><strong>Start Date:</strong></div>
                <div class="col-6">${formatDate(bookingData.startDate)}</div>
            </div>
            <div class="row mb-2">
                <div class="col-6"><strong>End Date:</strong></div>
                <div class="col-6">${formatDate(bookingData.endDate)}</div>
            </div>
            <div class="row mb-2">
                <div class="col-6"><strong>Customer:</strong></div>
                <div class="col-6">${bookingData.customerName}</div>
            </div>
            <div class="row mb-2">
                <div class="col-6"><strong>Pickup:</strong></div>
                <div class="col-6">${bookingData.pickupLocation}</div>
            </div>
        `;
    }
}

// Display total amount
function displayTotalAmount() {
    const totalElement = document.getElementById('totalAmount');
    if (totalElement && bookingData) {
        totalElement.textContent = `₹${bookingData.totalAmount}`;
    }
}

// Initialize payment method selection
function initializePaymentMethods() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            paymentMethod = this.value;
            showPaymentForm(paymentMethod);
        });
    });
}

// Show appropriate payment form based on method
function showPaymentForm(method) {
    // Hide all payment forms
    const forms = document.querySelectorAll('.payment-form');
    forms.forEach(form => form.style.display = 'none');
    
    // Show selected payment form
    switch(method) {
        case 'credit':
            document.getElementById('creditCardForm').style.display = 'block';
            break;
        case 'upi':
            document.getElementById('upiForm').style.display = 'block';
            break;
        case 'netbanking':
            document.getElementById('netbankingForm').style.display = 'block';
            break;
    }
}

// Initialize form validation
function initializeFormValidation() {
    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})/g, '$1 ').trim();
            this.value = value;
        });
    }
    
    // Expiry date formatting
    const expiryDate = document.getElementById('expiryDate');
    if (expiryDate) {
        expiryDate.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
    
    // CVV validation
    const cvv = document.getElementById('cvv');
    if (cvv) {
        cvv.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    }
}

// Process payment
function processPayment() {
    if (!validatePaymentForm()) {
        return;
    }
    
    // Show loading state
    const payButton = document.querySelector('button[onclick="processPayment()"]');
    const originalText = payButton.innerHTML;
    payButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
    payButton.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Simulate successful payment
        showPaymentSuccess();
        
        // Reset button
        payButton.innerHTML = originalText;
        payButton.disabled = false;
    }, 3000);
}

// Validate payment form
function validatePaymentForm() {
    const paymentTerms = document.getElementById('paymentTerms');
    
    if (!paymentTerms.checked) {
        showAlert('Please accept the payment terms', 'danger');
        return false;
    }
    
    switch(paymentMethod) {
        case 'credit':
            return validateCreditCardForm();
        case 'upi':
            return validateUPIForm();
        case 'netbanking':
            return validateNetBankingForm();
        default:
            return false;
    }
}

// Validate credit card form
function validateCreditCardForm() {
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const cardName = document.getElementById('cardName').value;
    const cardEmail = document.getElementById('cardEmail').value;
    
    if (!cardNumber || cardNumber.length < 16) {
        showAlert('Please enter a valid card number', 'danger');
        return false;
    }
    
    if (!expiryDate || expiryDate.length < 5) {
        showAlert('Please enter a valid expiry date', 'danger');
        return false;
    }
    
    if (!cvv || cvv.length < 3) {
        showAlert('Please enter a valid CVV', 'danger');
        return false;
    }
    
    if (!cardName.trim()) {
        showAlert('Please enter cardholder name', 'danger');
        return false;
    }
    
    if (!cardEmail || !isValidEmail(cardEmail)) {
        showAlert('Please enter a valid email address', 'danger');
        return false;
    }
    
    return true;
}

// Validate UPI form
function validateUPIForm() {
    const upiId = document.getElementById('upiId').value;
    const upiEmail = document.getElementById('upiEmail').value;
    
    if (!upiId || !upiId.includes('@')) {
        showAlert('Please enter a valid UPI ID', 'danger');
        return false;
    }
    
    if (!upiEmail || !isValidEmail(upiEmail)) {
        showAlert('Please enter a valid email address', 'danger');
        return false;
    }
    
    return true;
}

// Validate net banking form
function validateNetBankingForm() {
    const bankName = document.getElementById('bankName').value;
    const netbankingEmail = document.getElementById('netbankingEmail').value;
    
    if (!bankName) {
        showAlert('Please select a bank', 'danger');
        return false;
    }
    
    if (!netbankingEmail || !isValidEmail(netbankingEmail)) {
        showAlert('Please enter a valid email address', 'danger');
        return false;
    }
    
    return true;
}

// Show payment success modal
function showPaymentSuccess() {
    // Update booking confirmation details
    const confirmationDiv = document.getElementById('bookingConfirmation');
    if (confirmationDiv && bookingData) {
        confirmationDiv.innerHTML = `
            <div class="text-start">
                <p><strong>Booking ID:</strong> VR${Date.now()}</p>
                <p><strong>Vehicle:</strong> ${bookingData.vehicleName}</p>
                <p><strong>Amount Paid:</strong> ₹${bookingData.totalAmount}</p>
                <p><strong>Payment Method:</strong> ${getPaymentMethodName(paymentMethod)}</p>
            </div>
        `;
    }
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('paymentSuccessModal'));
    modal.show();
    
    // Clear booking data from localStorage
    localStorage.removeItem('bookingData');
}

// Download receipt
function downloadReceipt() {
    if (!bookingData) return;
    
    const receiptContent = generateReceipt();
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `VehicleRent_Receipt_${Date.now()}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Generate receipt content
function generateReceipt() {
    const receipt = `
VehicleRent - Payment Receipt
================================

Booking ID: VR${Date.now()}
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

CUSTOMER DETAILS:
-----------------
Name: ${bookingData.customerName}
Email: ${bookingData.customerEmail}
Phone: ${bookingData.customerPhone}

BOOKING DETAILS:
----------------
Vehicle: ${bookingData.vehicleName}
Duration: ${bookingData.duration} Day${bookingData.duration > 1 ? 's' : ''}
Start Date: ${formatDate(bookingData.startDate)}
End Date: ${formatDate(bookingData.endDate)}
Pickup Location: ${bookingData.pickupLocation}
Drop Location: ${bookingData.dropLocation}

PAYMENT DETAILS:
----------------
Payment Method: ${getPaymentMethodName(paymentMethod)}
Total Amount: ₹${bookingData.totalAmount}

Additional Services:
- Insurance: ${bookingData.insurance ? 'Yes' : 'No'}
- Helmet: ${bookingData.helmet ? 'Yes' : 'No'}
- Home Delivery: ${bookingData.delivery ? 'Yes' : 'No'}

Thank you for choosing VehicleRent!
==================================
    `;
    
    return receipt;
}

// Helper functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function getPaymentMethodName(method) {
    switch(method) {
        case 'credit': return 'Credit/Debit Card';
        case 'upi': return 'UPI';
        case 'netbanking': return 'Net Banking';
        default: return 'Unknown';
    }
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