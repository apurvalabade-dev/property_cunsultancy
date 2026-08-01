# PropConsult — Property Consultancy Management System

A full-stack property consultancy platform built with Java Spring Boot and React.

## Features

- **Public Website** — Property search, listings, detail pages, appointment booking, feedback
- **Customer Portal** — Saved properties, appointments, enquiries, profile
- **Agent Portal** — Property management, client CRM, inquiries, site visits, deals, commissions
- **Admin Portal** — Full system management, analytics dashboard

## Tech Stack

**Backend:** Java 21, Spring Boot 3.2, Spring Data JPA, Hibernate, MySQL, JWT, JavaMailSender

**Frontend:** React 18, TypeScript, Vite, TailwindCSS, Zustand, React Query, Axios

**Tools:** Maven, Docker, GitHub, Swagger UI

## Setup

### Prerequisites
- Java 21
- Node.js 18+
- Docker

### Backend
```bash
cd backend
docker compose up -d   # starts MySQL
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Default Users
Register via `/api/auth/register` with roles: `ADMIN`, `AGENT`, `CUSTOMER`

## API Documentation
Swagger UI: `http://localhost:8080/swagger-ui.html`

## Project Structure

property-consultancy/
├── backend/ # Spring Boot REST API
│ ├── src/main/java/com/propertyconsultancy/
│ │ ├── controller/
│ │ ├── service/
│ │ ├── repository/
│ │ ├── entity/
│ │ └── dto/
└── frontend/ # React + TypeScript SPA
└── src/
├── pages/ # public / customer / agent / admin
├── layouts/
├── api/
└── store/

