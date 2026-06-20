# VehicleRent - Vehicle Rental Platform

## Project Overview

VehicleRent is an online platform for renting 2-wheelers and 4-wheelers for daily or extended periods. The application supports two user types: **Users** (customers) and **Owners** (vehicle providers).

## Features

### User Features
- User registration and login
- Browse vehicles with advanced search and filter options
- View vehicles in list or card format
- Book vehicles with date selection and additional services
- Complete payment process with multiple payment methods
- Download booking receipts

### Owner Features
- Owner registration and login
- Add, update, and delete vehicles
- Receive booking notifications with email alerts
- Approve or reject booking requests
- Manage vehicle inventory with detailed statistics

## Sprint II Implementation

### Enhanced Search & Filter Module
- **Advanced Search**: Search by brand, model, features, mileage
- **Multiple Filters**: Vehicle type, condition, price range, mileage
- **Real-time Filtering**: Instant results as you type
- **Clear Filters**: One-click filter reset
- **No Results Handling**: User-friendly empty state

### Booking Module
- **Date Selection**: Pick start and end dates with validation
- **Duration Calculator**: Automatic duration calculation
- **Additional Services**: Insurance, helmet, home delivery options
- **Dynamic Pricing**: Real-time cost calculation
- **Customer Details**: Complete customer information collection
- **Location Selection**: Pickup and drop location options

### Payment Integration
- **Multiple Payment Methods**: Credit/Debit Card, UPI, Net Banking
- **Secure Payment Processing**: Form validation and security
- **Payment Confirmation**: Success modal with booking details
- **Receipt Generation**: Downloadable booking receipts
- **Email Notifications**: Payment confirmation emails

### Owner Approval System
- **Booking Management**: View all pending bookings
- **Approval/Rejection**: One-click booking approval
- **Email Notifications**: Automatic customer notifications
- **Status Tracking**: Real-time booking status updates

## Project Structure

```
VehicleRent/
├── vehiclerent_schema.sql    # Database schema
├── index.html                # Landing page
├── vehicles.html             # Vehicle listing with enhanced search
├── booking.html              # Booking form (Sprint II)
├── payment.html              # Payment processing (Sprint II)
├── login.html                # Login page
├── register.html             # Registration page
├── owner_dashboard.html      # Owner dashboard
├── css/
│   └── style.css            # Custom styles
├── js/
│   ├── main.js              # Core functionality
│   ├── booking.js           # Booking module (Sprint II)
│   └── payment.js           # Payment module (Sprint II)
└── README.md                # Project documentation
```

## Setup Instructions

### 1. Database Setup
1. Create a MySQL database named `vehiclerent`
2. Import the schema file:
   ```sql
   mysql -u username -p vehiclerent < vehiclerent_schema.sql
   ```

### 2. UI Setup
1. Open `index.html` in a web browser
2. Navigate through the application pages
3. Test the enhanced search and booking functionality

### 3. Testing Sprint II Features
- **Enhanced Search**: Try searching with different criteria
- **Booking Process**: Complete a full booking flow
- **Payment**: Test different payment methods
- **Owner Dashboard**: Approve/reject bookings

## Technology Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with custom animations
- **JavaScript** - Dynamic functionality
- **Bootstrap 5** - Responsive framework
- **Font Awesome** - Icons

### Backend (Planned for Sprint III)
- **Spring Boot** - Java framework
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **REST APIs** - Backend services

## User Stories Implementation

### ✅ Completed (Sprint I)
- [x] User/Owner registration and login
- [x] Vehicle browsing with search and filters
- [x] List and card view for vehicles
- [x] Database schema design
- [x] Static UI templates

### ✅ Completed (Sprint II)
- [x] Enhanced search functionality with multiple filters
- [x] Advanced filtering by price, mileage, features
- [x] Complete booking module with date selection
- [x] Additional services (insurance, helmet, delivery)
- [x] Payment integration with multiple methods
- [x] Owner approval system with email notifications
- [x] Receipt generation and download
- [x] Real-time pricing calculation

### 🔄 Planned (Sprint III)
- [ ] Spring Boot backend
- [ ] REST API development
- [ ] Database integration
- [ ] Email notifications
- [ ] File upload for vehicle images

## Sprint II Features in Detail

### Enhanced Search & Filter
- **Search by**: Brand, model, features, mileage
- **Filter by**: Vehicle type, condition, price range, mileage
- **Real-time updates**: Results update as you type
- **Clear filters**: Reset all filters with one click
- **No results handling**: User-friendly empty state

### Booking Module
- **Date Selection**: Calendar-based date picker
- **Duration Calculation**: Automatic day calculation
- **Additional Services**:
  - Insurance coverage (₹50/day)
  - Helmet rental (₹20/day)
  - Home delivery (₹100)
- **Dynamic Pricing**: Real-time cost updates
- **Form Validation**: Complete validation with error messages

### Payment System
- **Payment Methods**:
  - Credit/Debit Card
  - UPI
  - Net Banking
- **Form Validation**: Secure payment processing
- **Success Confirmation**: Modal with booking details
- **Receipt Download**: Text-based receipt generation

### Owner Dashboard Enhancements
- **Booking Management**: View and manage all bookings
- **Approval System**: One-click approve/reject
- **Email Notifications**: Simulated email alerts
- **Statistics**: Real-time dashboard statistics

## Database Schema

### Tables
1. **users** - Customer information
2. **owners** - Vehicle owner information
3. **vehicles** - Vehicle details and availability
4. **bookings** - Booking records and status
5. **vehicle_images** - Multiple images per vehicle

### Key Features
- **Foreign key relationships** for data integrity
- **ENUM types** for status and vehicle types
- **Timestamp fields** for audit trails
- **Sample data** for testing

## UI Features

### Design Elements
- **Gradient backgrounds** for modern look
- **Card-based layouts** for vehicle display
- **Hover effects** for interactive elements
- **Responsive design** for mobile compatibility
- **Custom animations** for smooth transitions

### Functionality
- **Real-time search** with instant filtering
- **Dynamic view switching** (list/card)
- **Form validation** with custom messages
- **Local storage** for user sessions
- **Alert system** for user feedback
- **Payment processing** with multiple methods
- **Receipt generation** and download

## Testing Guide

### Sprint II Testing Checklist

#### Enhanced Search
- [ ] Search by vehicle brand
- [ ] Search by vehicle model
- [ ] Filter by vehicle type (2-wheeler/4-wheeler)
- [ ] Filter by condition (Excellent/Good/Fair)
- [ ] Filter by price range
- [ ] Filter by mileage
- [ ] Clear all filters
- [ ] No results handling

#### Booking Process
- [ ] Select vehicle for booking
- [ ] Choose start and end dates
- [ ] Select rental duration
- [ ] Add additional services
- [ ] Fill customer details
- [ ] Select pickup/drop locations
- [ ] Accept terms and conditions
- [ ] Proceed to payment

#### Payment System
- [ ] Credit/Debit card payment
- [ ] UPI payment
- [ ] Net banking payment
- [ ] Form validation
- [ ] Payment processing
- [ ] Success confirmation
- [ ] Receipt download

#### Owner Dashboard
- [ ] View booking requests
- [ ] Approve bookings
- [ ] Reject bookings
- [ ] Email notifications
- [ ] Statistics updates

## Next Steps

### Sprint III Objectives
1. **Spring Boot Backend** - REST API development
2. **Database Integration** - Connect UI to database
3. **Authentication** - Secure login system
4. **File Upload** - Vehicle image management
5. **Email Service** - Real email notifications
6. **Admin Panel** - Advanced management features

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development Notes
- All JavaScript is vanilla (no frameworks)
- CSS uses modern features (flexbox, grid)
- Bootstrap 5 for responsive design
- Font Awesome 6 for icons
- Local storage for session management
- Form validation with custom messages

## License
This project is created for educational purposes.

---

**Note:** Sprint II implementation includes enhanced search, complete booking module, payment integration, and owner approval system. Backend integration will be implemented in Sprint III. 