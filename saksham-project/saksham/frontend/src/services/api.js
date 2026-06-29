import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const fetchStudents = (exam = 'ALL') =>
  api.get(`/students${exam !== 'ALL' ? `?exam=${exam}` : ''}`).then(r => r.data.data)

export const fetchCourses = () =>
  api.get('/courses').then(r => r.data.data)

export const submitEnquiry = (payload) =>
  api.post('/enquiries', payload).then(r => r.data)
