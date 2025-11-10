import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import Dashboard from "./pages/dashboard";
import Team from "./pages/team";
import Contacts from "./pages/contacts";
import Balances from "./pages/balances";
import Calendar from "./pages/calendar";
import Profile from "./pages/profile";
import Faq from "./pages/faq";
import LineChart from "./pages/lineChart";
import BarChart from "./pages/barChart";
import PieChart from "./pages/pieChart";
import Geography from "./pages/geography";
import NotFound from "./pages/NotFound";

import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      {/* Main Pages */}
      <Route index element={<Dashboard />} />
      <Route path="negara" element={<Team />} />
      <Route path="pelabuhan" element={<Contacts />} />
      <Route path="balances" element={<Balances />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="faq" element={<Faq />} />
      <Route path="profile" element={<Profile />} />

      {/* Charts */}
      <Route path="line" element={<LineChart />} />
      <Route path="bar" element={<BarChart />} />
      <Route path="pie" element={<PieChart />} />
      <Route path="geography" element={<Geography />} />

      {/* Page 404 */}
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
