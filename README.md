# 🚀 React Admin Dashboard

A modern **Admin Dashboard** built with **React 19**, **Vite 7**, and **Material UI (MUI)**.  
It provides an elegant, responsive, and interactive interface for managing data visualization, analytics, and admin operations — featuring **dark/light mode**, **interactive charts**, and **calendar & data grid integration**.

🔗 **Live Demo:** [https://react-admin-dashboard-eta-six.vercel.app/](https://react-admin-dashboard-eta-six.vercel.app/)

---

## 🌟 Features

✅ **Dark / Light Theme Mode** (auto-saved with localStorage)  
✅ **Fully Responsive Design** — adaptive to mobile, tablet, and desktop  
✅ **Dynamic Data Visualization** using [Nivo Charts](https://nivo.rocks/)  
✅ **Advanced Data Grid** using [MUI X Data Grid](https://mui.com/x/react-data-grid/)  
✅ **Integrated Calendar** with event interaction ([FullCalendar](https://fullcalendar.io/))  
✅ **Reusable UI Components** (Appbar, Drawer, Header, Cards, etc.)  
✅ **Optimized Performance** — powered by **Vite**  
✅ **React Router v7** for fast and smooth navigation  

---

## 🧩 Tech Stack

| Category | Technology |
|-----------|-------------|
| Frontend Framework | React 19 |
| Build Tool | Vite 7 |
| UI Library | Material UI v7 |
| Charts | Nivo (Pie, Bar, Line, Geo) |
| Data Grid | MUI X DataGrid |
| Calendar | FullCalendar |
| Forms | React Hook Form |
| Routing | React Router v7 |
| Hosting | Vercel |
| Linting | ESLint 9 |

---

## 📸 Screenshots


| Dashboard View | Charts & Analytics |
|-----------------|-------------------|
| ![Dashboard Screenshot](./public/images/shot.png) |

---

## ⚙️ Installation & Setup

To run this project locally:

```bash
# 1️⃣ Clone the repository
git clone https://github.com/MohammedNasser9/react-admin-dashboard.git

# 2️⃣ Navigate to project directory
cd react-admin-dashboard

# 3️⃣ Install dependencies
npm install

# 4️⃣ Run development server
npm run dev


react-admin-dashboard/
│
├── public/               # Static assets (fonts, images)
│
├── src/
│   ├── components/        # Shared UI components (charts, header, drawer, etc.)
│   │   ├── Appbar.jsx
│   │   ├── Drawer.jsx
│   │   ├── pieChart.jsx
│   │   ├── lineChart.jsx
│   │   ├── barChart.jsx
│   │   ├── geo.jsx
│   │   └── header.jsx
│   │
│   ├── pages/             # Main application pages
│   │   ├── dashboard/
│   │   ├── barChart/
│   │   ├── lineChart/
│   │   ├── pieChart/
│   │   ├── geography/
│   │   ├── calendar/
│   │   ├── contacts/
│   │   ├── team/
│   │   ├── faq/
│   │   ├── balances/
│   │   ├── profile/
│   │   └── NotFound/
│   │
│   ├── theme.js           # MUI custom theme configuration
│   ├── App.jsx            # Root layout with Drawer + Appbar
│   ├── main.jsx           # Application entry point
│   └── index.css
│
├── vite.config.js         # Vite configuration
├── package.json
└── README.md
