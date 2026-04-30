# AgriRentX 🚜

A full-stack agricultural equipment rental marketplace designed to efficiently connect farmers with tractor owners. 

## Features
* **User Accounts:** Secure registration and login for both equipment owners and renters.
* **Marketplace Listings:** Browse available tractors and agricultural machinery.
* **Rental Management:** Streamlined booking and transaction handling.

## Tech Stack
* **Frontend:** React
* **Backend:** Django REST Framework, Python
* **Database:** SQLite (or your specific database)

## Local Setup Instructions

### Prerequisites
* Node.js and npm
* Python 3.x

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment.
4. Install dependencies: `pip install -r requirements.txt`
5. Run migrations: `python manage.py migrate`
6. Start the server: `python manage.py runserver`

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm start`
