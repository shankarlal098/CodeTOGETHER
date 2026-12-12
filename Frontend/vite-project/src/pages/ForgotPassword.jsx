import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { NavLink } from "react-router-dom";
import axiosClient from "../utils/axiosClient";
import {
  KeyRound,
  Mail,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const schema = z.object({
  emailId: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setErrorMessage("");
      await axiosClient.post("/user/forgotPassword", data);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setErrorMessage(
        err.response?.data?.message ||
          "Could not send reset link. Please verify your email and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0d1117] bg-grid-pattern p-4 text-slate-100 selection:bg-sky-500 selection:text-slate-950">
      <div className="w-full max-w-[390px]">
        {/* Card */}
        <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] p-6 sm:p-7 shadow-2xl shadow-black/80">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1c2435] border border-[#2b374d] shadow-md mb-3">
              <KeyRound className="h-6 w-6 text-sky-400" />
            </div>

            <h1 className="text-xl font-bold tracking-tight text-white">
              Reset Password
            </h1>

            <p className="mt-1 text-xs text-slate-400 max-w-[280px]">
              Enter your email and we'll send you instructions to reset your password
            </p>
          </div>

          {/* Error Notice */}
          {errorMessage && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              <span className="leading-snug">{errorMessage}</span>
            </div>
          )}

          {/* Success Screen */}
          {success ? (
            <div className="space-y-4 text-center">
              <div className="flex flex-col items-center p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                <CheckCircle2 className="h-8 w-8 text-emerald-400 mb-2" />
                <p className="text-xs font-semibold text-white">Reset link sent!</p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Please check your inbox for instructions to reset your password.
                </p>
              </div>

              <NavLink
                to="/login"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1a2333] border border-[#283449] py-2.5 text-xs font-semibold text-slate-200 hover:text-white hover:bg-[#202b3e] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Login</span>
              </NavLink>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition-all hover:bg-sky-400 active:scale-[0.99] disabled:opacity-50 shadow-md shadow-sky-500/20"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                    <span>Sending...</span>
                  </div>
                ) : (
                  <>
                    <span>Send Reset Link</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <NavLink
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Sign In</span>
                </NavLink>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
