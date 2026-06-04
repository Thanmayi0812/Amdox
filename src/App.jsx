import { useState } from 'react'
import AuthPage from './components/AuthPage.jsx'
import JobSeekerProfile from './components/profile/jobseeker/JobSeekerProfile.jsx'
import EmployerProfile from './components/profile/employer/EmployerProfile.jsx'
import './App.css'

function App() {
  const [auth, setAuth] = useState({ loggedIn: false, role: null, user: null })

  const handleLogin = (role, user) => {
    setAuth({ loggedIn: true, role, user })
  }

  const handleLogout = () => {
    setAuth({ loggedIn: false, role: null, user: null })
  }

  if (auth.loggedIn && auth.role === 'jobseeker') {
    return <JobSeekerProfile user={auth.user} onLogout={handleLogout} />
  }

  if (auth.loggedIn && auth.role === 'employer') {
    return <EmployerProfile user={auth.user} onLogout={handleLogout} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <AuthPage onLogin={handleLogin} />
    </div>
  )
}

export default App
