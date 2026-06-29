import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './admin/pages/Login'
import Enquiries from './admin/pages/Enquiries'
import Students from './admin/pages/Students'
import AdminCourses from './admin/pages/Courses'
import AdminLayout from './admin/components/AdminLayout'
import ProtectedRoute from './admin/components/ProtectedRoute'

export default function App() {
  return (
    <Routes>
      {/* Public website */}
      <Route path="/" element={<Home />} />

      {/* Admin login — not protected */}
      <Route path="/admin/login" element={<Login />} />

      {/* Admin panel — everything inside requires a valid login */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/enquiries" replace />} />
        <Route path="enquiries" element={<Enquiries />} />
        <Route path="students" element={<Students />} />
        <Route path="courses" element={<AdminCourses />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
