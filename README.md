# 🛡️ SafeHer - Woman Safety App

<div align="center">

![SafeHer Logo](./frontend/public/shield.svg)

### A Modern Emergency Assistance & Safety Platform for Women

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Screenshots](#-screenshots) • [Team](#-team)

</div>

---

## 📺 Demo

<!-- Add your demo video here -->
<!-- Option 1: YouTube embed -->
<!-- [![SafeHer Demo](https://img.youtube.com/vi/YOUR_VIDEO_ID/maxresdefault.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID) -->

<!-- Option 2: Direct video file (drag & drop in GitHub issue, copy URL) -->
<!-- https://user-images.githubusercontent.com/YOUR_USER_ID/VIDEO_ID.mp4 -->

<!-- Option 3: GIF demo -->
<!-- ![SafeHer Demo](./demo/safeher-demo.gif) -->

> 🎥 **Demo Video Coming Soon** - Upload your demo video to YouTube or include as a GIF
>
> **How to add a demo video:**
> 1. **YouTube**: Upload video, replace `YOUR_VIDEO_ID` in the commented code above
> 2. **GitHub**: Go to any GitHub issue → Drag & drop your video → Copy the generated URL
> 3. **GIF**: Create a GIF using tools like ScreenToGif and save in `./demo/` folder

---

## ✨ Features

### 🔴 Emergency Panic Button
- **Hold-to-trigger** safety mechanism prevents accidental alerts
- GPS location capture with automatic sharing
- Haptic feedback and visual confirmation
- Works offline with automatic sync

### 💍 Smart Ring Integration (Samsung Galaxy Ring Inspired)
- Beautiful **3D animated ring visualization**
- Simulated BLE (Bluetooth Low Energy) connection
- **Double-tap** and **Long-press** emergency triggers
- Real-time heart rate monitoring simulation
- Battery status indicator

### 🗺️ Real-Time Safety Map
- Interactive map with **dark theme** (Leaflet + OpenStreetMap)
- Incident markers with custom styling
- **Safe zones** visualization (Police stations, Hospitals, etc.)
- Filter incidents by type
- Location-based danger zone heatmap

### 📝 Incident Reporting
- Comprehensive report submission form
- Auto-filled GPS coordinates and timestamp
- Multiple incident types (Emergency, Harassment, Stalking, Threat)
- **Anonymous reporting** option
- Offline storage with sync capability

### 👥 Role-Based Dashboards

| Role | Features |
|------|----------|
| **Victim** | Panic button, Smart ring, Report incidents, View safety map, Track reports |
| **Advocate** | View assigned cases, Contact victims, Schedule sessions, Track impact |
| **Admin** | Manage all reports, User management, Analytics dashboard, System stats |
| **Developer** | System health monitoring, API logs, Debug tools, Team info |

### 🔐 Additional Features
- JWT-based authentication
- Role-based access control
- Responsive design (Mobile-first)
- Beautiful animations (Framer Motion)
- IndexedDB offline storage

---

## 🛠️ Tech Stack

<div align="center">

| Frontend | Backend | Tools |
|----------|---------|-------|
| React 18 | Express.js | Vite |
| Tailwind CSS | JWT Auth | Git |
| Framer Motion | Node.js | npm |
| Radix UI | REST API | VS Code |
| React Router | Mock DB | ESLint |
| Leaflet Maps | CORS | Prettier |

</div>

---

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/safeher-women-safety-app.git

# Navigate to project directory
cd safeher-women-safety-app

# Install all dependencies (root, frontend, backend)
npm run install:all

# Start development servers (frontend + backend)
npm run dev
```

### Manual Installation

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies
cd ../backend && npm install

# Start backend server (Terminal 1)
cd backend && npm run dev

# Start frontend server (Terminal 2)
cd frontend && npm run dev
```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

---

## 🔑 Test Accounts

| Role | Email | Password |
|------|-------|----------|
| 👩 Victim | victim@test.com | password123 |
| 🤝 Advocate | advocate@test.com | password123 |
| 👨‍💼 Admin | admin@test.com | password123 |
| 👨‍💻 Developer | developer@test.com | password123 |

---

## 📸 Screenshots

<div align="center">

### Victim Dashboard
> Emergency panic button, Smart ring, Quick actions, Safety map preview

### Advocate Dashboard  
> Assigned cases, Session scheduling, Impact statistics

### Admin Dashboard
> System statistics, Report management, Analytics

### Developer Dashboard
> System health, API logs, Team information

</div>

<!-- Add your screenshots here -->
<!-- ![Dashboard](./screenshots/dashboard.png) -->
<!-- ![Safety Map](./screenshots/safety-map.png) -->
<!-- ![Smart Ring](./screenshots/smart-ring.png) -->

---

## 📁 Project Structure

```
safeher-women-safety-app/
├── 📁 backend/
│   ├── package.json
│   └── server.js              # Express API server
│
├── 📁 frontend/
│   ├── 📁 public/
│   │   └── shield.svg         # App logo
│   │
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📁 ui/         # Reusable UI components
│   │   │   ├── Layout.jsx     # App layout with navigation
│   │   │   ├── PanicButton.jsx
│   │   │   ├── SmartRing3D.jsx
│   │   │   ├── SafetyMap.jsx
│   │   │   └── IncidentForm.jsx
│   │   │
│   │   ├── 📁 pages/
│   │   │   ├── VictimDashboard.jsx
│   │   │   ├── AdvocateDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── DeveloperDashboard.jsx
│   │   │   └── ...
│   │   │
│   │   ├── 📁 context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── 📁 lib/
│   │   │   ├── api.js
│   │   │   ├── utils.js
│   │   │   └── OfflineStorage.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── package.json               # Root package with scripts
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | User login |
| POST | `/api/register` | User registration |
| GET | `/api/me` | Get current user |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/report` | Submit incident |
| GET | `/api/reports` | Get reports |
| PATCH | `/api/reports/:id/status` | Update status |

### Smart Ring
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/simulateRing` | Trigger ring alert |
| GET | `/api/ring/status` | Get ring status |
| POST | `/api/ring/connect` | Toggle connection |

---

## 👨‍💻 Team

<div align="center">

### SQE Course Project - FAST NUCES

| | Name | Roll Number | Role |
|:-:|------|-------------|------|
| 👨‍💻 | **M Abdullah Fawad** | 232052 | Lead Developer - Frontend Architecture & UI/UX |
| 👨‍🔧 | **M Ehtisham Amjad** | 231996 | Backend Developer - API & Database Design |
| 👨‍🎓 | **Hamdan Ali** | - | Full Stack Developer - Integration & Testing |

</div>

---

## 🚀 Future Enhancements

- [ ] Real Bluetooth Low Energy (BLE) integration
- [ ] Push notifications
- [ ] SMS alert system
- [ ] Voice-activated emergency trigger
- [ ] AI-based threat detection
- [ ] Integration with emergency services
- [ ] Multi-language support
- [ ] Real-time chat with advocates

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Leaflet](https://leafletjs.com/) - Maps
- [Radix UI](https://www.radix-ui.com/) - UI primitives
- Samsung Galaxy Ring - Design inspiration

---

<div align="center">

### 🛡️ SafeHer - Your Safety, Our Priority

Made with ❤️ for women's safety

**⭐ Star this repo if you found it helpful!**

</div>
