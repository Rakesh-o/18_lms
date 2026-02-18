"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password || !captcha) {
      alert("All fields are required");
      return;
    }

    // TEMP captcha check
    if (captcha !== "7K9M") {
      alert("Invalid CAPTCHA");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2100&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-slate-900/40" />

      {/* Language Toggle */}
      <div className="relative z-10 flex justify-end px-6 py-4">
        <div className="flex rounded-md bg-white/80 backdrop-blur">
          <button className="px-4 py-1 text-sm font-medium text-blue-700">
            English
          </button>
          <button className="px-4 py-1 text-sm text-gray-600 hover:text-blue-700">
            Hindi
          </button>
        </div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
          <div className="p-6">
            {/* Header */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">
                LMS
              </div>
              <h1 className="text-xl font-semibold text-blue-700">
                Lease Management System
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Government of Arunachal Pradesh
              </p>
            </div>

            {/* Warning */}
            <div className="mt-6 flex items-center gap-3 rounded-md bg-amber-100 px-4 py-3 text-amber-800">
              <ShieldCheck className="h-5 w-5" />
              <p className="text-sm font-medium">
                Authorized Government Users Only
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              {/* Username */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Username / Employee ID
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 pr-10 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* CAPTCHA */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Enter CAPTCHA
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-24 items-center justify-center rounded-md bg-gray-200 font-mono text-sm tracking-widest">
                    7K9M
                  </div>
                  <input
                    type="text"
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                    className="flex-1 rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-[#1a4a7c] py-2.5 text-sm font-semibold text-white disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t px-6 py-4 text-sm">
            <a href="#" className="text-blue-700 hover:underline">
              Forgot Password?
            </a>
            <a href="#" className="flex items-center gap-1 text-gray-600">
              <HelpCircle size={16} /> Help / Support
            </a>
          </div>
          <div className="ml-6 mb-4">
            <p className="text-sm font-medium">
              If you dont have an account, please{" "}
              <Link href="/register" className="text-blue-700">
                Sign up.
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Page Footer */}
      <div className="relative z-10 mt-6 pb-4 text-center text-xs text-white/80">
        © Government of Arunachal Pradesh – Lease Management System
      </div>
    </div>
  );
}
