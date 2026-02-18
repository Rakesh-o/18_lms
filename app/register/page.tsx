import Image from "next/image";
import Link from "next/link";
export default function Register() {
  return (
    <>
      <div className="relative min-h-screen w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2100&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-slate-900/40" />
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center font-sans">
          <div className="mt-5 border border-gray-300 rounded-2xl px-10 py-6 bg-white shadow-lg ">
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
            <form className="mt-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-600">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Enter your Username"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></input>
              </div>
              <div className="flex flex-col gap-2">
                <label className="mt-4 text-sm font-medium text-gray-600">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email ID"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></input>
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <label className="text-sm font-medium text-gray-600">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></input>
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <label className="text-sm font-medium text-gray-600">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Re-enter your password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></input>
              </div>
              <button className="w-full py-2 mt-4 bg-blue-900 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Register
              </button>
              <div>
                <p className="mt-2 text-sm font-medium">
                  If you already have an account, please{" "}
                  <Link href="/" className="text-blue-600">
                    Sign in.
                  </Link>
                </p>
              </div>
            </form>
          </div>
          <div className="relative z-10 mt-6 pb-4 text-center text-xs text-white/80">
            © Government of Arunachal Pradesh – Lease Management System
          </div>
        </div>
      </div>
    </>
  );
}
