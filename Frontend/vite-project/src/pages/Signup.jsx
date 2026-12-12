import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../redux/authSlice";
import {
  Code2,
  User,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Check,
} from "lucide-react";

// Form validation schema
const schema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().optional().default(""),
  emailId: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[0-9]/, "Must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
});

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const passwordValue = watch("password", "");

  // Password strength calculation
  const passwordCriteria = useMemo(() => {
    return [
      { label: "8+ characters", met: passwordValue.length >= 8 },
      { label: "1 uppercase", met: /[A-Z]/.test(passwordValue) },
      { label: "1 number", met: /[0-9]/.test(passwordValue) },
      { label: "1 symbol", met: /[^A-Za-z0-9]/.test(passwordValue) },
    ];
  }, [passwordValue]);

  const strengthScore = passwordCriteria.filter((c) => c.met).length;

  const onSubmit = async (data) => {
    try {
      setErrorMessage("");
      const resultAction = await dispatch(registerUser(data));

      if (registerUser.fulfilled.match(resultAction)) {
        navigate("/join");
      } else {
        const backendMessage =
          resultAction.payload?.message ||
          resultAction.payload ||
          resultAction.error?.message ||
          "Registration failed. Please try a different email.";
        setErrorMessage(backendMessage);
      }
    } catch (err) {
      console.error("Signup error:", err);
      setErrorMessage("Network error. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0d1117] bg-grid-pattern p-4 text-slate-100 selection:bg-sky-500 selection:text-slate-950">
      <div className="w-full max-w-[420px]">
        {/* Card */}
        <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] p-6 sm:p-7 shadow-2xl shadow-black/80">
          
          {/* Brand Header */}
          <div className="flex flex-col items-center text-center mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1c2435] border border-[#2b374d] shadow-md mb-3 group transition-transform hover:scale-105">
              <Code2 className="h-6 w-6 text-sky-400" />
            </div>

            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>Code</span>
              <span className="text-sky-400">Together</span>
            </h1>

            <p className="mt-1 text-xs text-slate-400">
              Create an account to start real-time pair programming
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
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
            
            {/* NAME ROW */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  First Name *
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <User className="h-3.5 w-3.5" />
                  </div>
                  <input
                    type="text"
                    placeholder="Ada"
                    {...register("firstName")}
                    className={`w-full rounded-xl bg-[#10141e] border ${
                      errors.firstName ? "border-rose-500" : "border-[#263145]"
                    } py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/40`}
                  />
                </div>
                {errors.firstName && (
                  <p className="mt-1 text-[10px] font-medium text-rose-400">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Lovelace"
                  {...register("lastName")}
                  className="w-full rounded-xl bg-[#10141e] border border-[#263145] py-2 px-3 text-xs text-slate-100 placeholder-slate-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/40"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Email Address *
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <input
                  type="email"
                  placeholder="name@example.com"
                  {...register("emailId")}
                  className={`w-full rounded-xl bg-[#10141e] border ${
                    errors.emailId ? "border-rose-500" : "border-[#263145]"
                  } py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/40`}
                />
              </div>
              {errors.emailId && (
                <p className="mt-1 text-[10px] font-medium text-rose-400">
                  {errors.emailId.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Password *
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  {...register("password")}
                  className={`w-full rounded-xl bg-[#10141e] border ${
                    errors.password ? "border-rose-500" : "border-[#263145]"
                  } py-2 pl-9 pr-9 text-xs text-slate-100 placeholder-slate-600 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400/40`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
              </div>

              {/* Password Strength Meter */}
              {passwordValue && (
                <div className="mt-2 space-y-1.5">
                  <div className="flex h-1 w-full gap-1 overflow-hidden rounded-full bg-[#1b2333]">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-full flex-1 transition-all duration-300 ${
                          strengthScore >= step
                            ? strengthScore <= 1
                              ? "bg-rose-500"
                              : strengthScore <= 3
                              ? "bg-sky-400"
                              : "bg-emerald-400"
                            : "bg-transparent"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-1 text-[10px] font-mono">
                    {passwordCriteria.map((c, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-1 ${
                          c.met ? "text-sky-300" : "text-slate-600"
                        }`}
                      >
                        <Check className={`h-2.5 w-2.5 ${c.met ? "text-sky-400" : "text-slate-700"}`} />
                        <span>{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {errors.password && (
                <p className="mt-1 text-[10px] font-medium text-rose-400">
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
                    <span>Creating account...</span>
                  </div>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* LOGIN REDIRECT */}
          <div className="mt-5 border-t border-[#232c3e] pt-3.5 text-center">
            <p className="text-xs text-slate-400">
              Already have an account?{" "}
              <NavLink
                to="/login"
                className="font-semibold text-sky-400 hover:text-sky-300 transition-colors"
              >
                Sign in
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
