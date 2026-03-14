# AfyaFlow Frontend

AfyaFlow is a **hospital queue and appointment management system** designed to streamline patient flow, appointment booking, and hospital operations.

This repository contains the **React frontend** that connects to the **AfyaFlow Spring Boot backend API**.

---

# Tech Stack

Frontend is built using:

* React
* Vite
* React Router
* TanStack Query
* Axios
* Tailwind CSS *(optional – install later)*

---

# Project Setup

## 1. Clone the repository

```bash
git clone <repository-url>
cd afyaFlow-frontend
```

---

## 2. Install dependencies

```bash
npm install
```

---

## 3. Install required libraries

```bash
npm install react-router-dom
npm install @tanstack/react-query
npm install axios
npm install lucide-react
```

Optional styling (later stage):

```bash
npm install -D tailwindcss postcss autoprefixer
```

---

## 4. Start development server

```bash
npm run dev
```

The application will run on:

```
http://localhost:5173
```

---

# Project Structure

The project follows a **modular architecture** so different developers can work on different screens without conflicts.

```
src
│
├── api
│   ├── apiClient.js
│   ├── patientApi.js
│   ├── doctorApi.js
│   ├── appointmentApi.js
│   └── queueApi.js
│
├── components
│   ├── AppointmentCard.jsx
│   ├── PatientCard.jsx
│   ├── QueueCard.jsx
│   ├── StatCard.jsx
│   └── StatusBadge.jsx
│
├── context
│   └── AuthContext.jsx
│
├── pages
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── PatientDashboard.jsx
│   ├── BookAppointment.jsx
│   ├── ReceptionistDashboard.jsx
│   ├── DoctorDashboard.jsx
│   ├── QueueManagement.jsx
│   ├── AdminDashboard.jsx
│   └── NotFound.jsx
│
├── hooks
│
├── App.jsx
└── main.jsx
```

---

# Page Assignment (Team Work)

Each developer should **own one screen/page**.

| Page                  | Description                    |
| --------------------- | ------------------------------ |
| LandingPage           | Public homepage                |
| Login                 | User login                     |
| Register              | New user registration          |
| PatientDashboard      | Patient portal dashboard       |
| BookAppointment       | Multi-step appointment booking |
| ReceptionistDashboard | Queue check-in                 |
| DoctorDashboard       | Doctor patient queue           |
| QueueManagement       | Queue monitoring               |
| AdminDashboard        | Analytics and reports          |
| NotFound              | 404 page                       |

---

# Backend API Integration

Frontend communicates with the **Spring Boot backend** through REST APIs.

Main backend entities:

* Patient
* Doctor
* Department
* Appointment
* Queue
* User
* Role

Example API endpoints:

```
GET    /patients
POST   /patients

GET    /doctors
GET    /departments

POST   /appointments
GET    /appointments

GET    /queue
POST   /queue
```

All API requests must be made through the **api layer**.

Example:

```javascript
import { api } from "../api/apiClient";

export const getPatients = () => {
  return api.get("/patients");
};
```

---

# API Client

Create `src/api/apiClient.js`

```javascript
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8080",
});
```

---

# Authentication System

Authentication state is managed using **AuthContext**.

Location:

```
src/context/AuthContext.jsx
```

Responsibilities:

* store logged in user
* store authentication token
* provide login/logout functions

---

# Routing

Routing is managed using **React Router**.

Example in `App.jsx`:

```javascript
<Routes>

<Route path="/" element={<LandingPage />} />

<Route path="/login" element={<Login />} />

<Route path="/register" element={<Register />} />

<Route path="/patient" element={<PatientDashboard />} />

<Route path="/doctor" element={<DoctorDashboard />} />

<Route path="/receptionist" element={<ReceptionistDashboard />} />

<Route path="/admin" element={<AdminDashboard />} />

</Routes>
```

---

# Development Rules

To keep the project stable, follow these rules:

## 1. One page per developer

Do not modify another developer's page unless necessary.

---

## 2. Do not call APIs directly inside components

Always use the `api` folder.

Correct:

```
api/patientApi.js
```

Incorrect:

```
fetch("http://localhost:8080/patients")
```

inside components.

---

## 3. Reusable components go in `/components`

Example:

```
PatientCard
AppointmentCard
QueueCard
```

---

## 4. Use consistent naming

Use **kebab-case** for routes:

```
/book-appointment
/patient-dashboard
```

---

# Development Workflow

When building a page:

1. Create the page inside `/pages`
2. Add route in `App.jsx`
3. Create API functions in `/api`
4. Build UI
5. Connect API using React Query

---

# Example React Query usage

```javascript
import { useQuery } from "@tanstack/react-query";
import { getPatients } from "../api/patientApi";

const { data, isLoading } = useQuery({
  queryKey: ["patients"],
  queryFn: getPatients,
});
```

---

# Future Improvements

Planned improvements:

* Tailwind UI styling
* JWT authentication
* Role-based access
* Notification system
* Real-time queue updates
* Dashboard analytics

---

# AfyaFlow Goal

AfyaFlow aims to:

* reduce hospital waiting times
* digitize patient queues
* improve appointment scheduling
* provide better healthcare workflow management
