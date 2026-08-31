import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import AppLayout from './components/layout/AppLayout'
import ProtectedRoute from './routes/ProtectedRoute'
import { ToastProvider } from './components/ui/Toast'

import Login         from './pages/Login'
import Dashboard     from './pages/Dashboard'
import Equipment     from './pages/Equipment'
import Categories    from './pages/Categories'
import Locations     from './pages/Locations'
import IoTDevices    from './pages/IoTDevices'
import Sensors       from './pages/Sensors'
import SensorReadings from './pages/SensorReadings'
import Maintenance   from './pages/Maintenance'
import Incidents     from './pages/Incidents'
import Alerts        from './pages/Alerts'
import Technicians   from './pages/Technicians'
import Reports       from './pages/Reports'
import Settings      from './pages/Settings'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard"       element={<Dashboard />} />
                <Route path="/equipment"       element={<Equipment />} />
                <Route path="/categories"      element={<Categories />} />
                <Route path="/locations"       element={<Locations />} />
                <Route path="/iot-devices"     element={<IoTDevices />} />
                <Route path="/sensors"         element={<Sensors />} />
                <Route path="/sensor-readings" element={<SensorReadings />} />
                <Route path="/maintenance"     element={<Maintenance />} />
                <Route path="/incidents"       element={<Incidents />} />
                <Route path="/alerts"          element={<Alerts />} />
                <Route path="/technicians"     element={<Technicians />} />
                <Route path="/reports"         element={<Reports />} />
                <Route path="/settings"        element={<Settings />} />
              </Route>
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}
