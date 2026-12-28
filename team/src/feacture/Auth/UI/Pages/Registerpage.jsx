
import React, { useState } from "react";

const Registerpage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    terms: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const passwordStrength = () => {
    const password = formData.password;
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.terms) {
      alert("Please accept the Terms of Service.");
      return;
    }

    console.log("Registration Data:", formData);
    alert("Account created successfully!");
  };

  const strength = passwordStrength();

  return (
    <div className="min-h-screen bg-[#111116] text-white flex flex-col border-t-2 border-purple-500">

      {/* Main Section */}
      <div className="flex flex-1 min-h-[calc(100vh-45px)]">

        {/* LEFT SIDE */}
        <div className="hidden md:flex w-[40%] relative flex-col justify-between overflow-hidden border-r border-white/10 p-8 lg:p-12">

          {/* Abstract Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#111a30] via-[#101522] to-[#101018]" />

          <div className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: `
                radial-gradient(ellipse at 30% 35%, rgba(44,105,160,0.5), transparent 45%),
                radial-gradient(ellipse at 75% 65%, rgba(64,44,120,0.4), transparent 50%),
                radial-gradient(ellipse at 45% 90%, rgba(21,90,130,0.3), transparent 40%)
              `
            }}
          />

          {/* Decorative Lines */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                repeating-linear-gradient(120deg, transparent 0px, transparent 28px, #64748b 29px, transparent 30px),
                repeating-linear-gradient(60deg, transparent 0px, transparent 45px, #64748b 46px, transparent 47px)
              `
            }}
          />

          {/* Logo */}
          <div className="relative z-10">
            <h2 className="text-sm font-bold tracking-wide">
              Synthetix AI
            </h2>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-md">

            <div className="flex items-center gap-2 mb-5">
              <span className="text-purple-400 text-lg">✦</span>
              <p className="text-[10px] tracking-[2px] text-purple-300 font-semibold">
                NEXT-GEN INTELLIGENCE
              </p>
            </div>

            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
              Accelerate your team's
              <br />
              intelligence.
            </h1>

            <p className="text-gray-400 text-sm leading-6 max-w-sm">
              Connect your enterprise data to our specialized AI
              models and unlock unparalleled strategic insights
              in seconds.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
              <div>
                <h3 className="text-lg font-bold">99.9%</h3>
                <p className="text-[10px] text-gray-500">
                  Uptime
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold">ISO</h3>
                <p className="text-[10px] text-gray-500">
                  27001 Certified
                </p>
              </div>
            </div>

          </div>

          <div className="relative z-10">
            <h3 className="text-sm font-bold">Synthetix AI</h3>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 flex items-center justify-center px-5 py-10 sm:px-10">

          <div className="w-full max-w-[390px]">

            {/* Heading */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold mb-2">
                Create your account
              </h1>

              <p className="text-gray-400 text-xs">
                Experience the future of collaborative data intelligence.
              </p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="block text-xs font-medium mb-2 text-gray-300">
                  Full Name
                </label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21a7 7 0 0 1 14 0" />
                  </svg>

                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-[#1b1b22] border border-[#34343d] rounded-md py-3 pl-10 pr-4 text-xs text-white outline-none focus:border-purple-500 transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-medium mb-2 text-gray-300">
                  Email Address
                </label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full bg-[#1b1b22] border border-[#34343d] rounded-md py-3 pl-10 pr-4 text-xs text-white outline-none focus:border-purple-500 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-medium mb-2 text-gray-300">
                  Password
                </label>

                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    minLength={8}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a strong password"
                    className="w-full bg-[#1b1b22] border border-[#34343d] rounded-md py-3 pl-10 pr-12 text-xs text-white outline-none focus:border-purple-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white text-xs"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {/* Password Strength */}
                <div className="mt-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className={`h-1 flex-1 rounded-full transition ${
                          strength >= item
                            ? strength <= 2
                              ? "bg-red-400"
                              : strength === 3
                              ? "bg-yellow-400"
                              : "bg-green-400"
                            : "bg-[#34343d]"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-[10px] text-purple-300 mt-1">
                    {formData.password.length === 0
                      ? "Password strength"
                      : strength <= 2
                      ? "Weak password"
                      : strength === 3
                      ? "Good password"
                      : "Strong password"}
                  </p>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  name="terms"
                  id="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  required
                  className="mt-0.5 accent-purple-500"
                />

                <label
                  htmlFor="terms"
                  className="text-[10px] text-gray-400 leading-5"
                >
                  I agree to the{" "}
                  <a href="/terms" className="text-purple-400 hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="text-purple-400 hover:underline">
                    Privacy Policy
                  </a>.
                </label>
              </div>

              {/* Create Account */}
              <button
                type="submit"
                className="w-full py-3 rounded-md text-black font-semibold text-xs bg-gradient-to-r from-[#a78bfa] to-[#d0a9ff] hover:brightness-110 transition duration-300 shadow-lg shadow-purple-900/20"
              >
                Create Account
              </button>

            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="h-px flex-1 bg-[#34343d]" />
              <span className="text-[9px] text-gray-600 tracking-widest">
                OR CONTINUE WITH
              </span>
              <div className="h-px flex-1 bg-[#34343d]" />
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-4">

              <button
                type="button"
                className="flex items-center justify-center gap-2 border border-[#34343d] rounded-md py-3 text-xs text-gray-300 hover:bg-[#22222a] transition"
              >
                <span className="font-bold text-sm">G</span>
                Google
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 border border-[#34343d] rounded-md py-3 text-xs text-gray-300 hover:bg-[#22222a] transition"
              >
                <span className="text-sm">✣</span>
                SSO
              </button>

            </div>

            {/* Login */}
            <div className="text-center mt-8">
              <p className="text-xs text-gray-400">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-purple-300 font-semibold hover:underline"
                >
                  Log In
                </a>
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="min-h-[45px] border-t border-white/10 px-5 sm:px-8 flex flex-wrap items-center justify-between gap-3 py-3 text-[9px] text-gray-500">

        <h3 className="font-bold text-white">
          Synthetix AI
        </h3>

        <div className="flex flex-wrap gap-4">
          <a href="/privacy" className="hover:text-white">Privacy Policy</a>
          <a href="/terms" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Security</a>
          <a href="#" className="hover:text-white">System Status</a>
        </div>

        <p>© 2026 Synthetix AI. All rights reserved.</p>

      </footer>
    </div>
  );
};

export default Registerpage;
