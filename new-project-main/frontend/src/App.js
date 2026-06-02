import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Layout } from "./components/Layout";
import { DashboardLayout } from "./components/portal/DashboardLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Admissions from "./pages/Admissions";
import Facilities from "./pages/Facilities";
import Faculty from "./pages/Faculty";
import StudentLife from "./pages/StudentLife";
import Gallery from "./pages/Gallery";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import StudentDashboard from "./pages/portal/StudentDashboard";
import TeacherDashboard from "./pages/portal/TeacherDashboard";
import AdminDashboard from "./pages/portal/AdminDashboard";
import ComingSoon from "./pages/portal/ComingSoon";

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public site */}
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/academics" element={<Academics />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/facilities" element={<Facilities />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/student-life" element={<StudentLife />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/news" element={<News />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

            {/* Auth */}
            <Route path="/login" element={<Login />} />

            {/* Portal */}
            <Route
              path="/portal"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="student" replace />} />
              <Route path="student" element={<ProtectedRoute roles={["student"]}><StudentDashboard /></ProtectedRoute>} />
              <Route path="student/:section" element={<ProtectedRoute roles={["student"]}><ComingSoon /></ProtectedRoute>} />
              <Route path="teacher" element={<ProtectedRoute roles={["teacher"]}><TeacherDashboard /></ProtectedRoute>} />
              <Route path="teacher/:section" element={<ProtectedRoute roles={["teacher"]}><ComingSoon /></ProtectedRoute>} />
              <Route path="admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
              <Route path="admin/:section" element={<ProtectedRoute roles={["admin"]}><ComingSoon /></ProtectedRoute>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
