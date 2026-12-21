import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import { AuthProvider } from './providers/Auth'
import LoginPage from './views/auth/LoginPage'
import RegisterPage from './views/auth/RegisterPage'
import DashboardPage from './views/home/DashboardPage'
import ProtectedRoute from './routers/ProtectedRoute'
import JobsPage from './views/job/JobPage'
import JobForm from './views/job/JobFormPage'
import ApplicationsPage from './views/applications/ApplicationsPage'
import ApplicationDetailsPage from './views/applications/ApplicationDetailsPage'
import AppLayout from './views/home/Applayout'
import PublicJobOverviewPage from './views/job/PublicJobOverviewPage'
import JobApplyPage from './views/job/JobApplyPage'
import JobApplicationSuccessPage from './views/job/JobApplicationSuccessPage'
import JobOverviewPage from './views/job/JobOverviewPage'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/jobs/public/:publicLinkToken"
            element={<PublicJobOverviewPage />}
          />       
            <Route
              path="/jobs/public/:publicLinkToken/apply"
              element={<JobApplyPage />}
            />
            <Route
              path="/jobs/public/:publicLinkToken/application-success"
              element={<JobApplicationSuccessPage />}
            />      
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
              <Route path="/jobs/:jobId" element={<JobOverviewPage />} />
              <Route path="/job_form" element={<JobForm />} />
              <Route path="/applications" element={<ApplicationsPage />} />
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