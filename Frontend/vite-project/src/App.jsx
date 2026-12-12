import { Routes, Route, Navigate } from "react-router-dom";
import JoinPage from "./pages/JoinPage";
import RoomPage from "./pages/RoomPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./redux/authSlice";
import { useEffect } from "react";
import ProtectedRoute from "./components/protected/ProtectedRoute";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0d1117] bg-grid-pattern text-slate-100">
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#161b22] border border-[#262f40] shadow-xl mb-4 animate-pulse">
            <svg
              className="h-7 w-7 text-sky-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-white tracking-tight">
            <span>
              Code<span className="text-sky-400">Together</span>
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-ping"></span>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Initializing workspace...
          </p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* ROOT */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/join" replace />
          ) : (
            <Navigate to="/signup" replace />
          )
        }
      />

      {/* PUBLIC ROUTES */}
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/join" replace /> : <Login />
        }
      />

      <Route
        path="/signup"
        element={
          isAuthenticated ? <Navigate to="/join" replace /> : <Signup />
        }
      />

      {/* PROTECTED ROUTES */}
      <Route
        path="/join"
        element={
          <ProtectedRoute>
            <JoinPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/room/:roomId"
        element={
          <ProtectedRoute>
            <RoomPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/forgot-password"
        element={
          isAuthenticated ? <Navigate to="/join" replace /> : <ForgotPassword />
        }
      />
      <Route
        path="/reset-password/:token"
        element={
          isAuthenticated ? <Navigate to="/join" replace /> : <ResetPassword />
        }
      />

      {/* FALLBACK */}
      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? "/join" : "/signup"} replace />}
      />
    </Routes>
  );
}

export default App;
