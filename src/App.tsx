import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import AppLayout from './components/layout/Applayout'


import { AuthProvider } from './providers/Auth'
import LoginPage from './views/auth/LoginPage'
import RegisterPage from './views/auth/RegisterPage'
import DashboardPage from './views/home/DashboardPage'
import WorkspacePage from './views/home/WorkspacePage'
import ProtectedRoute from './routers/ProtectedRoute'
import JobsPage from './views/job/JobPage'
import JobForm from './views/job/JobFormPage'
import CandidatesPage from './views/candidates/CandidatesPage'
import ApplicationsPage from './views/applications/ApplicationsPage'
import ApplicationDetailsPage from './views/applications/ApplicationDetailsPage'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected recruiter workspace */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
              />

              <Route
                path="/dashboard"
                element={<DashboardPage />}
              />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/job_form" element={<JobForm />} />
              <Route path="/applications" element={<ApplicationsPage />} />
              <Route path="/candidates" element={<CandidatesPage />} />
              <Route
                path="/applications/:applicationId"
                element={<ApplicationDetailsPage />}
              />
              {/* <Route path="/applications" element={<WorkspacePage />} /> */}
            </Route>
          </Route>

          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App