import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { isSupabaseConfigured } from "@knowself/ui";
import { useAuth } from "./lib/auth";
import { hasPin, isUnlocked } from "./lib/pin";
import { Welcome } from "./pages/Welcome";
import { Register } from "./pages/Register";
import { Verify } from "./pages/Verify";
import { Login } from "./pages/Login";
import { ForgotPassword, ResetPassword } from "./pages/Password";
import { Onboarding } from "./pages/Onboarding";
import { Home } from "./pages/Home";
import { ManageApps } from "./pages/ManageApps";
import { ComingSoon } from "./pages/ComingSoon";
import { PinLock } from "./pages/PinLock";
import { AppShell } from "./components/AppShell";
import { Splash } from "./components/Splash";
import { ConfigNotice } from "./components/ConfigNotice";

export function App() {
  if (!isSupabaseConfigured()) return <ConfigNotice />;
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/welcome" element={<PublicOnly><Welcome /></PublicOnly>} />
      <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/onboarding" element={<RequireAuth allowIncomplete><Onboarding /></RequireAuth>} />
      <Route element={<RequireAuth><AppShell /></RequireAuth>}>
        <Route path="/home" element={<Home />} />
        <Route path="/apps" element={<ManageApps />} />
        <Route path="/activity" element={<ComingSoon title="Activity" />} />
        <Route path="/community" element={<ComingSoon title="Community" />} />
        <Route path="/calendar" element={<ComingSoon title="Calendar" />} />
        <Route path="/new" element={<ComingSoon title="New experience" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function RootRedirect() {
  const { session, loading } = useAuth();
  if (loading) return <Splash />;
  return <Navigate to={session ? "/home" : "/welcome"} replace />;
}

function PublicOnly({ children }: { children: JSX.Element }) {
  const { session, loading } = useAuth();
  if (loading) return <Splash />;
  if (session) return <Navigate to="/home" replace />;
  return children;
}

function RequireAuth({ children, allowIncomplete = false }: { children: JSX.Element; allowIncomplete?: boolean }) {
  const { session, profile, loading } = useAuth();
  const location = useLocation();
  if (loading || (session && !profile)) return <Splash />;
  if (!session) return <Navigate to="/welcome" replace state={{ from: location.pathname }} />;
  if (!allowIncomplete && !profile?.onboarding_completed_at) return <Navigate to="/onboarding" replace />;
  if (hasPin(session.user.id) && !isUnlocked(session.user.id)) return <PinLock />;
  return children;
}
