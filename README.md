# Smart Skill Swap & Micro-Service Marketplace

A complete MERN stack web application with an Admin and User panel. Built to satisfy academic requirements including clear MVC structure, functional React, and clean, simple REST APIs.

## Features Explanation

**Admin Panel Modules:**
1. **Authentication:** Secure standalone JWT-based login for administrators ensuring route containment.
2. **Dashboard:** Aggregate metrics to view totals across Users, Services, and Requests utilizing database counting.
3. **User Management:** Full CRUD for system users. Admins can toggle the active/inactive status of any user dynamically.
4. **Service Management:** View all services, search by title, filter by category, and toggle the active/inactive status of any user-created service.
5. **Category Management:** Full CRUD to create and manage the exact categories that users can associate to listings.

**User Panel Modules:**
1. **Authentication:** Standard JWT-based Register and Login interfaces. A secure DiceBear avatar URL is natively generated for every new user contextually based on their formatted name strings.
2. **Service Listing:** Users can create and manage their own micro-services under their distinct profile ID (Full CRUD).
3. **Browse Services:** Search active services via text or utilize the innate Web Speech API (Voice Search icon click). Results can also be filtered by predefined administrative categories.
4. **Request Management:** Send an outward request for a service, and Accept/Reject incoming requests originating on your own created services. 
5. **Profile Management:** Update personal information, email, and alter your cryptographically hashed password transparently.

## Setup Instructions

### Pre-requisites
- MongoDB server running locally or via Atlas.
- Node.js (v18+ recommended)

### 1. Backend Setup
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install the necessary NodeJS scaling packages:
   ```bash
   npm install
   ```
3. A `.env` file should naturally exist there with contents relative to:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/smart-skill-swap
   JWT_SECRET=academic_project_super_secret_key
   ```
4. Start the backend server logic layer:
   ```bash
   node server.js
   ```

### 2. Frontend Setup
1. Open a *new* terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Ensure you initialize the static dependencies map:
   ```bash
   npm install
   ```
3. Boot the Vite hot-reloading development server:
   ```bash
   npm run dev
   ```
4. Navigation Router endpoints begin dynamically at base domain (typically `http://localhost:5173/`):
   - `/` -> Default fallback redirecting to user login.
   - `/register` -> General onboarding component.
   - `/admin-login` -> Targeted portal for Administrative dashboards.

## RESTful API Endpoints

### Authentication
- `POST /api/auth/register` - Instantiate a user mapping.
- `POST /api/auth/login` - Standard consumer login issuing JWT.
- `POST /api/auth/admin-login` - Distinct role-driven admin validation.

### Users
- `GET /api/users` - List all users (Admin Context - search valid)
- `POST /api/users` - Manually map a backend user (Admin)
- `PUT /api/users/:id` - General details patch manipulation (Admin)
- `DELETE /api/users/:id` - Wipe user completely (Admin)
- `PUT /api/users/:id/status` - Toggle Active/Inactive status mapping (Admin)
- `GET /api/users/profile` - Self profile secure retrieval
- `PUT /api/users/profile` - Self profile alterations patching.

### Categories
- `GET /api/categories` - Fetch all domains globally.
- `POST /api/categories` - Initialize new domain category (Admin)
- `PUT /api/categories/:id` - Patch category details (Admin)
- `DELETE /api/categories/:id` - Wipe administrative category completely. (Admin)

### Services
- `GET /api/services` - Search active catalogues with search/category conditionals.
- `POST /api/services` - Propose a newly formed published offering.
- `GET /api/services/me` - Retreive listings authored specifically by the JWT caller.
- `PUT /api/services/:id` - Update target listing details appropriately. 
- `DELETE /api/services/:id` - Deprecate and drop listing from index.
- `PUT /api/services/:id/status` - Toggle listing visibility dynamically. (Admin bounds)

### Requests
- `GET /api/requests` - Ascertain historical connection endpoints. (Admin bounds)
- `POST /api/requests` - Issue a new target-service connection mapping.
- `GET /api/requests/my` - Fetch outgoing sent interactions.
- `GET /api/requests/received` - Fetch incoming resolution constraints applied to own services.
- `PUT /api/requests/:id` - Respond and mark status string flags (e.g., accepted).
- `DELETE /api/requests/:id` - Drop/cancel unfulfilled communication link.

### Dashboard Apprehensions
- `GET /api/dashboard/stats` - Pull aggregated collection dataset totals targeting visualization metrics.
