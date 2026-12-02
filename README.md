# Explore Eastern India 🌏

### Discover the Beauty, Heritage and Culture of Eastern India

[![Frontend](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)](https://explore-eastern-india.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-Railway-purple?logo=railway)](https://explore-eastern-india-production.up.railway.app/)
[![Java](https://img.shields.io/badge/Java-25-orange?logo=openjdk)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.x-brightgreen?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-Vite-blue?logo=react)](https://react.dev/)

**Explore Eastern India** is a full-stack tourism web application designed to showcase the cultural heritage, historical landmarks, spiritual destinations and tourism experiences of Eastern India.

The platform allows visitors to explore destinations, search and filter places, discover tourism services and guides, and interact with an AI-powered tourism chatbot. It also provides an admin dashboard for managing tourism-related content.

## 🌐 Live Demo

- **Frontend:** https://explore-eastern-india.vercel.app/
- **Backend:** https://explore-eastern-india-production.up.railway.app/
- **Health Check:** https://explore-eastern-india-production.up.railway.app/actuator/health
- **GitHub Repository:** https://github.com/0xamitkumar3/explore-eastern-india

## ✨ Features

### 👥 User Features

- Browse tourism destinations with detailed information.
- Search destinations by name and location.
- Filter destinations by category and district.
- Explore tourism services and local tour guides.
- View destination images through the image gallery.
- Interact with an AI-powered tourism chatbot.
- Responsive user interface for desktop and mobile devices.

### 🔐 Admin Dashboard

- Secure admin authentication using Spring Security and JWT.
- Manage destinations with CRUD operations.
- Add, update and delete tourism services.
- Manage tour guides.
- Upload and manage destination images.
- Admin dashboard for managing tourism content.

### 🤖 AI Tourism Chatbot

- Integrated with the Groq API.
- Provides tourism-related assistance.
- Helps users discover information about destinations and travel experiences.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS |
| Backend | Java, Spring Boot |
| Security | Spring Security, JWT |
| Database | TiDB Cloud (MySQL compatible) |
| ORM | Spring Data JPA, Hibernate |
| AI Integration | Spring AI, Groq API |
| Build Tool | Maven, npm |
| Backend Hosting | Railway |
| Frontend Hosting | Vercel |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

```text
Explore-Eastern-India/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/explore/exploreeasternindia/
│   │       │       ├── admin/
│   │       │       ├── config/
│   │       │       ├── controller/
│   │       │       ├── entity/
│   │       │       ├── repository/
│   │       │       ├── security/
│   │       │       └── service/
│   │       └── resources/
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   └── package.json
│
└── README.md
```

*Note: The directory tree is a high-level overview; actual folders may contain additional modules.*

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Java 25
- Node.js and npm
- Maven (or use the included Maven Wrapper)
- MySQL-compatible database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/0xamitkumar3/explore-eastern-india.git

cd explore-eastern-india
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Configure your database credentials and application settings in your local environment or `application.properties`.

Configure the following environment variables where required:

```env
DB_URL=your_database_jdbc_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password

JWT_SECRET=your_jwt_secret

ADMIN_USERNAME=your_admin_username
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

GROQ_API_KEY=your_groq_api_key
```

Run the backend:

**Windows:**
```powershell
.\mvnw.cmd spring-boot:run
```

**Linux/macOS:**
```bash
./mvnw spring-boot:run
```

Backend runs locally at:

`http://localhost:8080`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

Frontend runs locally at:

`http://localhost:5173`

## 🚀 Deployment

The application is deployed using the following services:

| Component | Platform |
|---|---|
| React Frontend | Vercel |
| Spring Boot Backend | Railway |
| Database | TiDB Cloud |

The frontend communicates with the deployed Spring Boot backend through the configured API base URL. Production environment variables and CORS settings are configured for deployment.

## 🔒 Security

- JWT-based authentication for admin access.
- Password encoding using Spring Security.
- Protected admin routes and management APIs.
- Environment variables used for sensitive configuration.
- CORS configured for the deployed frontend.

**Important:** Never commit database passwords, JWT secrets, API keys or other credentials to GitHub.

## 🎯 Project Objective

The main objective of Explore Eastern India is to provide a centralized digital platform that promotes tourism, preserves cultural heritage and makes it easier for travelers to discover destinations and tourism services across Eastern India.

## 🔮 Future Enhancements

- Expand destination coverage across more Eastern Indian states.
- Improve destination recommendations and personalization.
- Add advanced search and filtering options.
- Enhance the chatbot with more tourism-specific knowledge.
- Add additional travel-planning and visitor-support features.

## 👨‍💻 Developer

**Amit Kumar**

- GitHub: [@0xamitkumar3](https://github.com/0xamitkumar3)
- LinkedIn: [Amit Kumar](https://www.linkedin.com/in/amitkumarfd03)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Explore Eastern India — Discover. Experience. Explore.**
