export const student = {
  name: 'Taha Khurram',
  roll: '494544',
  batch: 20,
  campus: 'Zaitoon Ashraf IT Park',
  city: 'Karachi',
  course: 'Modern Web Application Development',
  enrolled: true,
  schedule: ['Mon', 'Wed', 'Fri'],
  classTime: '01:00 PM – 03:00 PM',
}

export const scheduleDays = [
  { day: 'Sun', date: 22, active: false },
  { day: 'Mon', date: 23, active: true },
  { day: 'Tue', date: 24, active: false },
  { day: 'Wed', date: 25, active: true },
  { day: 'Thu', date: 26, active: false },
  { day: 'Fri', date: 27, active: true },
  { day: 'Sat', date: 28, active: false },
]

export const progressModules = [
  { name: 'Web Designing', completed: 20, total: 20, status: 'done' },
  { name: 'Front-End Development', completed: 27, total: 31, status: 'active' },
  { name: 'Modern Front-End Development', completed: 11, total: 14, status: 'active' },
  { name: 'Back-End Development', completed: 7, total: 16, status: 'behind' },
]

export const attendanceSummary = {
  totalClasses: 176,
  present: 99,
  leave: 0,
  absent: 77,
}

export const attendanceLog = [
  { id: 1, date: 'Mon, Nov 2, 2026', status: 'absent' },
  { id: 2, date: 'Wed, Nov 4, 2026', status: 'absent' },
  { id: 3, date: 'Fri, Nov 6, 2026', status: 'present' },
  { id: 4, date: 'Wed, Nov 11, 2026', status: 'present' },
  { id: 5, date: 'Fri, Nov 13, 2026', status: 'present' },
  { id: 6, date: 'Mon, Nov 16, 2026', status: 'absent' },
  { id: 7, date: 'Wed, Nov 18, 2026', status: 'present' },
  { id: 8, date: 'Fri, Nov 20, 2026', status: 'present' },
  { id: 9, date: 'Mon, Nov 23, 2026', status: 'present' },
]

export const feeHistory = [
  { month: 'Nov 2026', amount: 1000, type: 'Monthly', due: '08-Nov-2026', voucher: '202611494544', status: 'paid' },
  { month: 'Oct 2026', amount: 1000, type: 'Monthly', due: '08-Oct-2026', voucher: '202610494544', status: 'paid' },
  { month: 'Sep 2026', amount: 1000, type: 'Monthly', due: '08-Sep-2026', voucher: '202609494544', status: 'paid' },
  { month: 'Aug 2026', amount: 1000, type: 'Monthly', due: '14-Aug-2026', voucher: '202608494544', status: 'paid' },
  { month: 'Jul 2026', amount: 1000, type: 'Monthly', due: '08-Jul-2026', voucher: '202607494544', status: 'paid' },
]

export const assignments = [
  { id: 1, title: 'Full-Stack E-Commerce & Admin Panel', topics: 11, due: 'October 30, 2026', status: 'approved' },
  { id: 2, title: 'HCM Lite — Challenge Brief: Build an AI Assistant', topics: 0, due: 'October 25, 2026', status: 'closed', tag: 'Hackathon' },
  { id: 3, title: 'Student & Teacher Login Portal', topics: 6, due: 'September 28, 2026', status: 'approved' },
  { id: 4, title: 'Admin Panel (E-commerce Dashboard)', topics: 7, due: 'September 10, 2026', status: 'approved' },
  { id: 5, title: 'QUICKSERVE WMA (Batch-20)', topics: 0, due: 'August 30, 2026', status: 'closed', tag: 'Hackathon' },
  { id: 6, title: 'E-Commerce Website (React JS)', topics: 4, due: 'August 17, 2026', status: 'late' },
]

export const quizzes = [
  { id: 1, title: 'JavaScript (Quiz-4)', module: 'Modern Front-End Development', questions: 40, attempts: '1/3', score: 88, status: 'passed' },
  { id: 2, title: 'JavaScript (Quiz-3)', module: 'Modern Front-End Development', questions: 40, attempts: '1/3', score: 78, status: 'passed' },
  { id: 3, title: 'JavaScript (Quiz-2)', module: 'Modern Front-End Development', questions: 40, attempts: '1/3', score: 90, status: 'passed' },
  { id: 4, title: 'JavaScript (Quiz-1)', module: 'Modern Front-End Development', questions: 40, attempts: '1/3', score: 95, status: 'passed' },
  { id: 5, title: 'CSS Quiz', module: 'Front-End Development', questions: 40, attempts: '2/3', score: 65, status: 'failed' },
  { id: 6, title: 'HTML Quiz', module: 'Web Designing', questions: 40, attempts: '1/3', score: 75, status: 'passed' },
]
