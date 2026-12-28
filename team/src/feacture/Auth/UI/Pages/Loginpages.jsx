
import React, { useState } from "react";
import {
  Cloud,
    LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  Network,
} from "lucide-react";

const Loginpages = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password, remember });
  };

  return (
    <div className="min-h-screen bg-[#141217] flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute w-96 h-96 bg-purple-900/10 blur-[120px] rounded-full top-10 right-10" />
      <div className="absolute w-96 h-96 bg-purple-900/10 blur-[120px] rounded-full bottom-0 left-0" />

      <div className="relative z-10 w-full max-w-[430px]">

        {/* Login Card */}
        <div className="bg-[#201b20] border border-[#373037] rounded-xl px-8 sm:px-8 py-8 shadow-2xl">

          {/* Logo */}
          <div className="flex flex-col items-center mb-8">

            <div className="w-12 h-12 bg-[#7053b6] rounded-lg flex items-center justify-center mb-4 shadow-lg">
              <Network size={28} className="text-white" />
            </div>

            <h1 className="text-white text-2xl font-semibold">
              Synthetix AI
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Sign in to your workspace
            </p>

          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4 mb-8">

            <button
              type="button"
              className="flex items-center justify-center gap-2 bg-[#302d32] border border-[#414047] hover:bg-[#3b3740] transition rounded-lg py-3 text-white text-xs font-semibold"
            >
              <Cloud size={21} />
              GOOGLE
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2 bg-[#302d32] border border-[#414047] hover:bg-[#3b3740] transition rounded-lg py-3 text-white text-xs font-semibold"
            >
              GITHUB
            </button>

          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-[#353038] flex-1" />
            <span className="text-gray-400 text-xs whitespace-nowrap">
              or continue with email
            </span>
            <div className="h-px bg-[#353038] flex-1" />
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="mb-6">
              <label className="block text-gray-300 text-[11px] font-semibold mb-2">
                EMAIL ADDRESS
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"
                />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-[#100e12] border border-[#39343d] rounded-lg py-3 pl-10 pr-4 text-white text-sm outline-none placeholder:text-gray-600 focus:border-[#7958c4] transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-5">

              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-300 text-[11px] font-semibold">
                  PASSWORD
                </label>

                <a
                  href="/forgot-password"
                  className="text-purple-300 hover:text-purple-200 text-xs"
                >
                  Forgot password?
                </a>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-[#100e12] border border-[#39343d] rounded-lg py-3 pl-10 pr-12 text-white text-sm outline-none placeholder:text-gray-600 focus:border-[#7958c4] transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 mb-6">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                id="remember"
                className="accent-[#7655bc] w-4 h-4 cursor-pointer"
              />

              <label
                htmlFor="remember"
                className="text-gray-400 text-xs cursor-pointer"
              >
                Stay signed in
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#7053b6] hover:bg-[#8063c8] text-white rounded-lg py-4 flex items-center justify-center gap-3 text-sm font-medium transition duration-300 shadow-lg shadow-purple-900/20"
            >
              Sign In
              <LogIn size={17} />
            </button>

          </form>

          {/* Sign Up */}
          <div className="border-t border-[#39343d] mt-8 pt-6 text-center">
            <p className="text-gray-400 text-xs">
              Don't have an account?
              <a
                href="/signup"
                className="text-purple-300 font-semibold ml-2 hover:text-purple-200"
              >
                Sign Up
              </a>
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-600 text-xs">
            © 2024 Synthetix AI. Enterprise Intelligence Platforms.
          </p>

          <div className="flex justify-center gap-5 mt-3">
            <a href="/privacy" className="text-gray-600 hover:text-gray-400 text-xs">
              Privacy Policy
            </a>

            <a href="/terms" className="text-gray-600 hover:text-gray-400 text-xs">
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Loginpages;
