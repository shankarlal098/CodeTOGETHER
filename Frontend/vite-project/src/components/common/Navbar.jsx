import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import LogoutButton from "../auth/LogoutButton";
import {
  Code2,
  FolderCode,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();
  const user = useSelector((state) => state.auth?.user);

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setShowMobileMenu(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === "/join" && (location.pathname === "/join" || location.pathname === "/")) {
      return true;
    }
    return location.pathname.startsWith(path);
  };

  const userInitial = user?.firstName ? user.firstName.charAt(0).toUpperCase() : "U";
  const userEmail = user?.emailId || user?.email || "developer@codetogether.dev";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#242b3b] bg-[#12161f]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-8">
          <Link to="/join" className="group flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1a2130] border border-[#2b374d] text-sky-400 transition-all group-hover:border-sky-400/60 group-hover:shadow-[0_0_12px_rgba(56,189,248,0.25)]">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-bold tracking-tight text-white font-sans">
                  Code<span className="text-sky-400">Together</span>
                </span>
                <span className="rounded-md border border-[#2c374d] bg-[#18202f] px-1.5 py-0.5 text-[10px] font-semibold text-sky-300 font-mono">
                  v2.0
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            <Link
              to="/join"
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                isActive("/join")
                  ? "bg-[#1c2436] text-sky-400 border border-sky-500/30 shadow-sm font-semibold"
                  : "text-slate-400 hover:bg-[#18202f] hover:text-slate-200"
              }`}
            >
              <FolderCode className="h-4 w-4" />
              <span>Rooms & Workspaces</span>
            </Link>
          </nav>
        </div>

        {/* Right Section: Status, Profile, Mobile Toggle */}
        <div className="flex items-center gap-3">
          {/* Live Indicator */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#252f42] bg-[#161c28] px-3 py-1 text-[11px] font-medium text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="font-mono text-slate-400">Live Workspace</span>
          </div>

          {/* Profile Dropdown */}
          <div ref={profileRef} className="relative z-50">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="group flex items-center gap-2 rounded-xl border border-[#263145] bg-[#171e2c] p-1.5 pr-2.5 transition-colors hover:border-sky-500/40 hover:bg-[#1d273a] active:scale-[0.98]"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#202b3e] text-xs font-bold text-sky-400 border border-[#2f3d56]">
                {userInitial}
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 group-hover:text-white transition-transform" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-[#263145] bg-[#161d2a] p-2 shadow-2xl shadow-black/80 animate-in fade-in zoom-in-95 duration-100">
                <div className="border-b border-[#232c3f] px-3 py-2.5 mb-1">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#202b3e] text-xs font-bold text-sky-400 border border-[#2f3d56]">
                      {userInitial}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-white truncate">
                        {user?.firstName || "Developer"}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {userEmail}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <Link
                    to="/join"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-[#202a3c] hover:text-white"
                  >
                    <FolderCode className="h-4 w-4 text-sky-400" />
                    <span>Collaborative Rooms</span>
                  </Link>
                </div>

                <div className="my-1 border-t border-[#232c3f]"></div>

                <div className="p-0.5">
                  <LogoutButton />
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-[#263145] bg-[#171e2c] text-slate-400 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {showMobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-[#242b3b] bg-[#12161f] px-4 py-3 space-y-1">
          <Link
            to="/join"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium ${
              isActive("/join")
                ? "bg-[#1c2436] text-sky-400 border border-sky-500/30"
                : "text-slate-400 hover:bg-[#18202f]"
            }`}
          >
            <FolderCode className="h-4 w-4 text-sky-400" />
            <span>Rooms & Workspaces</span>
          </Link>
        </div>
      )}
    </header>
  );
}
