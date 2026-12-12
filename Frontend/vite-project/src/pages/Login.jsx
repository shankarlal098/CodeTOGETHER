import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/authSlice";
import {
  Code2,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

// Form validation schema
const schema = z.object({
  emailId: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      setErrorMessage("");
      const resultAction = await dispatch(loginUser(data));

      if (loginUser.fulfilled.match(resultAction)) {
        navigate("/join");
      } else {
        const backendMessage =
          resultAction.payload?.message ||
          resultAction.payload ||
          resultAction.error?.message ||
          "Authentication failed. Please verify your credentials.";
        setErrorMessage(backendMessage);
      }
    } catch (err) {
      console.error("Login unexpected error:", err);
      setErrorMessage("Network error. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0d1117] bg-grid-pattern p-4 text-slate-100 selection:bg-sky-500 selection:text-slate-950">
      <div className="w-full max-w-[390px]">
        {/* Card */}
        <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] p-6 sm:p-7 shadow-2xl shadow-black/80">
          
          {/* Brand Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1c2435] border border-[#2b374d] shadow-md mb-3 group transition-transform hover:scale-105">
              <Code2 className="h-6 w-6 text-sky-400" />
            </div>

            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>Code</span>
              <span className="text-sky-400">Together</span>
            </h1>

            <p className="mt-1 text-xs text-slate-400">
              Sign in to collaborate and code in real-time
            </p>
          </div>

          {/* Error Notice */}
          {errorMessage && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              <span className="leading-snug">{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* EMAIL */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  placeholder="name@example.com"
                  {...register("emailId")}
                  className={`w-full rounded-xl bg-[#10141e] border ${
                    errors.emailId ? "border-rose-500" : "border-[#263145]"
                  } py-2.5 pl-10 pr-3.5 text-xs text-slate-100 placeholder-slate-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/40`}
                />
              </div>
              {errors.emailId && (
                <p className="mt-1 text-[11px] font-medium text-rose-400">
                  {errors.emailId.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Password
                </label>
                <NavLink
                  to="/forgot-password"
                  className="text-[11px] font-medium text-sky-400 hover:text-sky-300 transition-colors"
                >
                  Forgot password?
                </NavLink>
              </div>

              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...register("password")}
                  className={`w-full rounded-xl bg-[#10141e] border ${
                    errors.password ? "border-rose-500" : "border-[#263145]"
                  } py-2.5 pl-10 pr-10 text-xs text-slate-100 placeholder-slate-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/40`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-[11px] font-medium text-rose-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition-all hover:bg-sky-400 active:scale-[0.99] disabled:opacity-50 shadow-md shadow-sky-500/20"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* SIGNUP REDIRECT */}
          <div className="mt-6 border-t border-[#232c3e] pt-4 text-center">
            <p className="text-xs text-slate-400">
              Don't have an account?{" "}
              <NavLink
                to="/signup"
                className="font-semibold text-sky-400 hover:text-sky-300 transition-colors"
              >
                Sign up
              </NavLink>
            </p>
          </div>
        </div>

        {/* Subtle Footer */}
        <div className="mt-5 text-center text-[11px] text-slate-500">
          <span>Protected with end-to-end WebRTC & JWT Auth</span>
        </div>
      </div>
    </div>
  );
}
