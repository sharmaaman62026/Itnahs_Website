
import { useState } from "react";
import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      {/* Existing Navbar */}
      {/* <Navbar /> */}

      {/* Login Page */}
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4 py-8">

        {/* Itnahs Logo */}
        <Link
          to="/"
          className="text-3xl font-bold mb-6"
        >
          Shop<span className="text-orange-500">Zone</span>
        </Link>

        {/* Login Card */}
        <div className="bg-white border rounded-lg p-6 w-full max-w-md shadow-sm">

          <h1 className="text-2xl font-semibold mb-6">
            Sign in
          </h1>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Login will work after Spring Boot integration.");
            }}
          >
            {/* Email */}
            <div>
              <label className="block font-medium mb-2">
                Email or mobile number
              </label>

              <input
                type="text"
                placeholder="Enter email or mobile number"
                className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="font-medium">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-blue-600 text-sm hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="w-full border rounded-md p-3"
                required
              />

              <label className="flex gap-2 mt-3 text-sm">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) =>
                    setShowPassword(e.target.checked)
                  }
                />
                Show password
              </label>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 rounded-md py-3 font-semibold"
            >
              Sign in
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-5">
            By continuing, you agree to Itnahs's Terms
            and Privacy Policy.
          </p>

          {/* Register Section */}
          <div className="border-t mt-6 pt-5 text-center">

            <p className="text-sm text-gray-600 mb-3">
              New to Itnahs?
            </p>

            <Link
              to="/register"
              className="block w-full border rounded-md py-3 hover:bg-gray-50 font-medium"
            >
              Create your Itnahs account
            </Link>

          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
