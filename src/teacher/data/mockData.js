export const teacher = {
  name: 'Sir Hamza Aleem',
  designation: 'Instructor — Web Development',
  campus: 'Zaitoon Ashraf IT Park',
  city: 'Karachi',
}

export const batches = [
  { id: 'b20', name: 'Batch 20', course: 'Modern Web Application Development', students: 42, schedule: ['Mon', 'Wed', 'Fri'], time: '01:00 PM – 03:00 PM' },
  { id: 'b21', name: 'Batch 21', course: 'Modern Web Application Development', students: 38, schedule: ['Tue', 'Thu'], time: '03:00 PM – 05:00 PM' },
  { id: 'b18', name: 'Batch 18', course: 'Front-End Development', students: 45, schedule: ['Sun', 'Tue', 'Thu'], time: '10:00 AM – 12:00 PM' },
]

export const scheduleDays = [
  { day: 'Sun', date: 22, active: false },
  { day: 'Mon', date: 23, active: true },
  { day: 'Tue', date: 24, active: false },
  { day: 'Wed', date: 25, active: true },
  { day: 'Thu', date: 26, active: false },
  { day: 'Fri', date: 27, active: true },
  { day: 'Sat', date: 28, active: false },
]

export const students = [
  { id: 494544, name: 'Taha Khurram', attendance: 56, avgScore: 82, pendingWork: 1, batch: 'b20' },
  { id: 494521, name: 'Ayesha Noor', attendance: 91, avgScore: 94, pendingWork: 0, batch: 'b20' },
  { id: 494533, name: 'Bilal Sheikh', attendance: 78, avgScore: 70, pendingWork: 2, batch: 'b20' },
  { id: 494560, name: 'Hira Fatima', attendance: 88, avgScore: 88, pendingWork: 0, batch: 'b20' },
  { id: 494502, name: 'Usman Tariq', attendance: 64, avgScore: 61, pendingWork: 3, batch: 'b20' },
  { id: 494577, name: 'Sana Malik', attendance: 95, avgScore: 91, pendingWork: 0, batch: 'b20' },
  { id: 494588, name: 'Ahmed Raza', attendance: 70, avgScore: 75, pendingWork: 1, batch: 'b21' },
  { id: 494591, name: 'Zoya Khan', attendance: 83, avgScore: 86, pendingWork: 0, batch: 'b21' },
]

export const assignmentsToGrade = [
  { id: 1, title: 'Full-Stack E-Commerce & Admin Panel', batch: 'Batch 20', due: 'October 30, 2026', submitted: 38, total: 42, ungraded: 9 },
  { id: 2, title: 'Student & Teacher Login Portal', batch: 'Batch 20', due: 'September 28, 2026', submitted: 40, total: 42, ungraded: 0 },
  { id: 3, title: 'Admin Panel (E-commerce Dashboard)', batch: 'Batch 21', due: 'September 10, 2026', submitted: 35, total: 38, ungraded: 4 },
  { id: 4, title: 'E-Commerce Website (React JS)', batch: 'Batch 18', due: 'August 17, 2026', submitted: 44, total: 45, ungraded: 0 },
]

export const submissionsForAssignment = [
  { studentId: 494544, name: 'Taha Khurram', submittedAt: 'Oct 29, 2026', status: 'ungraded', score: null },
  { studentId: 494521, name: 'Ayesha Noor', submittedAt: 'Oct 28, 2026', status: 'graded', score: 92 },
  { studentId: 494533, name: 'Bilal Sheikh', submittedAt: 'Oct 30, 2026', status: 'ungraded', score: null },
  { studentId: 494560, name: 'Hira Fatima', submittedAt: 'Oct 27, 2026', status: 'graded', score: 88 },
  { studentId: 494502, name: 'Usman Tariq', submittedAt: '—', status: 'missing', score: null },
]

export const quizzesOverview = [
  { id: 1, title: 'JavaScript (Quiz-4)', module: 'Modern Front-End Development', batch: 'Batch 20', attempted: 39, total: 42, avgScore: 81, status: 'published' },
  { id: 2, title: 'CSS Quiz', module: 'Front-End Development', batch: 'Batch 20', attempted: 42, total: 42, avgScore: 69, status: 'published' },
  { id: 3, title: 'HTML Quiz', module: 'Web Designing', batch: 'Batch 21', attempted: 30, total: 38, avgScore: 78, status: 'published' },
  { id: 4, title: 'Node.js Basics (Quiz-1)', module: 'Back-End Development', batch: 'Batch 20', attempted: 0, total: 42, avgScore: null, status: 'draft' },
]

export const feeOverview = [
  { batch: 'Batch 20', month: 'Nov 2026', totalStudents: 42, paid: 37, pending: 5, overdue: 2 },
  { batch: 'Batch 21', month: 'Nov 2026', totalStudents: 38, paid: 30, pending: 6, overdue: 2 },
  { batch: 'Batch 18', month: 'Nov 2026', totalStudents: 45, paid: 44, pending: 1, overdue: 0 },
]

export const feeDefaulters = [
  { id: 494502, name: 'Usman Tariq', batch: 'Batch 20', month: 'Nov 2026', amount: 1000, status: 'overdue' },
  { id: 494533, name: 'Bilal Sheikh', batch: 'Batch 20', month: 'Nov 2026', amount: 1000, status: 'pending' },
  { id: 494588, name: 'Ahmed Raza', batch: 'Batch 21', month: 'Nov 2026', amount: 1000, status: 'overdue' },
]

export const announcements = [
  { id: 1, title: 'Hackathon submission deadline extended', batch: 'Batch 20', date: 'Nov 20, 2026', body: 'The HCM Lite hackathon submission deadline has been extended by 3 days due to server issues on the portal.' },
  { id: 2, title: 'No class on Friday (public holiday)', batch: 'All batches', date: 'Nov 18, 2026', body: 'Classes will remain suspended this Friday. Regular schedule resumes Monday.' },
  { id: 3, title: 'Quiz-1 Node.js postponed', batch: 'Batch 20', date: 'Nov 12, 2026', body: 'Node.js Quiz-1 has been postponed to next week to allow more practice time.' },
]
