import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

// Attach the saved JWT to every outgoing request, if one exists.
// Public endpoints simply ignore the header; admin endpoints require it.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// If the token is invalid/expired, the backend returns 401 — log the admin out
// automatically so they're not stuck on a broken screen.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_username')
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login'
      }
    }
    return Promise.reject(error)
  }
)

// ── Public site APIs ────────────────────────────────────
export const fetchStudents = (exam = 'ALL') =>
  api.get(`/students${exam !== 'ALL' ? `?exam=${exam}` : ''}`).then(r => r.data.data)

export const fetchCourses = () =>
  api.get('/courses').then(r => r.data.data)

export const submitEnquiry = (payload) =>
  api.post('/enquiries', payload).then(r => r.data)

// ── Auth ─────────────────────────────────────────────────
export const login = (username, password) =>
  api.post('/auth/login', { username, password }).then(r => r.data.data)

// ── Admin — Enquiries ────────────────────────────────────
export const fetchAllEnquiries = () =>
  api.get('/admin/enquiries').then(r => r.data.data)

export const markEnquiryContacted = (id) =>
  api.patch(`/admin/enquiries/${id}/contacted`).then(r => r.data)

export const deleteEnquiry = (id) =>
  api.delete(`/admin/enquiries/${id}`).then(r => r.data)

// ── Admin — Students ─────────────────────────────────────
export const addStudent = (student) =>
  api.post('/students', student).then(r => r.data.data)

export const deleteStudent = (id) =>
  api.delete(`/students/${id}`).then(r => r.data)

// ── Admin — Courses ───────────────────────────────────────
export const addCourse = (course) =>
  api.post('/courses', course).then(r => r.data.data)

export const deleteCourse = (id) =>
  api.delete(`/courses/${id}`).then(r => r.data)
