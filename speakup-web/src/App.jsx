import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { EmployeeRoute, GuestRoute, HrRoute, ProtectedRoute } from './components/Guards'
import LoginPage from './pages/LoginPage'
import MyConcernsPage from './pages/MyConcernsPage'
import SubmitConcernPage from './pages/SubmitConcernPage'
import ConcernDetailPage from './pages/ConcernDetailPage'
import HrDashboardPage from './pages/HrDashboardPage'
import HrConcernDetailPage from './pages/HrConcernDetailPage'
import NotAllowedPage from './pages/NotAllowedPage'
import NotFoundPage from './pages/NotFoundPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<MyConcernsPage />} />
              <Route element={<EmployeeRoute />}>
                <Route path="/concerns/new" element={<SubmitConcernPage />} />
              </Route>
              <Route path="/concerns/:id" element={<ConcernDetailPage />} />

              <Route element={<HrRoute />}>
                <Route path="/hr" element={<HrDashboardPage />} />
                <Route path="/hr/concerns/:id" element={<HrConcernDetailPage />} />
              </Route>
            </Route>

            <Route path="/not-allowed" element={<NotAllowedPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
