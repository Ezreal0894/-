import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/Layout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Login } from '@/pages/auth/Login';
import { Register } from '@/pages/auth/Register';

// Swimmer Pages
import { Marketplace } from '@/pages/swimmer/Marketplace';
import { Dashboard as SwimmerDashboard } from '@/pages/swimmer/Dashboard';
import { Feedback } from '@/pages/swimmer/Feedback';

// Staff Pages
import { CheckIn } from '@/pages/staff/CheckIn';
import { Status } from '@/pages/staff/Status';
import { TicketManager } from '@/pages/staff/TicketManager';
import { Messages } from '@/pages/staff/Messages';

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { UserManagement } from '@/pages/admin/UserManagement';
import { Sessions } from '@/pages/admin/Sessions';
import { Maintenance } from '@/pages/admin/Maintenance';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Swimmer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['swimmer']} />}>
          <Route element={<MainLayout />}>
            <Route path="/swimmer/marketplace" element={<Marketplace />} />
            <Route path="/swimmer/dashboard" element={<SwimmerDashboard />} />
            <Route path="/swimmer/feedback" element={<Feedback />} />
          </Route>
        </Route>

        {/* Staff Routes */}
        <Route element={<ProtectedRoute allowedRoles={['staff', 'admin']} />}>
          <Route element={<MainLayout />}>
            <Route path="/staff/check-in" element={<CheckIn />} />
            <Route path="/staff/status" element={<Status />} />
            <Route path="/staff/tickets" element={<TicketManager />} />
            <Route path="/staff/messages" element={<Messages />} />
          </Route>
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<MainLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/sessions" element={<Sessions />} />
            <Route path="/admin/maintenance" element={<Maintenance />} />
          </Route>
        </Route>

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
