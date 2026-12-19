
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "Demo registration submitted. Spring Boot registration is not connected yet."
    );
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-4 py-8">

      {/* Logo */}
      <Link to="/" className="text-3xl font-bold text-slate-900 mb-6">
        Shop<span className="text-yellow-500">Zone</span>
      </Link>

      {/* Registration Card */}
      <div className="w-full max-w-sm border border-gray-300 rounded-lg p-7 shadow-sm">

        <h1 className="text-3xl font-normal mb-5">
          Create account
        </h1>

        <form onSubmit={handleSubmit}>

          <label className="block text-sm font-bold mb-2">
            Your name
          </label>

          <input
            type="text"
            name="name"
            placeholder="First and last name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300"
          />

          <label className="block text-sm font-bold mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300"
          />

          <label className="block text-sm font-bold mb-2">
            Mobile number
          </label>

          <input
            type="tel"
            name="mobile"
            placeholder="10-digit mobile number"
            value={formData.mobile}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit mobile number"
            required
            className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300"
          />

          <label className="block text-sm font-bold mb-2">
            Password
          </label>

          <div className="relative mb-2">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              required
              className="w-full border border-gray-400 rounded-md px-3 py-2 pr-16 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 text-sm text-blue-700"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <p className="text-xs text-gray-500 mb-5">
            Password must contain at least 8 characters.
          </p>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 border border-yellow-600 rounded-full py-2 text-sm font-medium"
          >
            Create your Itnahs account
          </button>

        </form>

        {message && (
          <p className="mt-4 text-sm text-blue-700 bg-blue-50 p-3 rounded">
            {message}
          </p>
        )}

        <p className="text-xs text-gray-600 mt-5 leading-5">
          By creating an account, you agree to Itnahs's{" "}
          <Link to="/terms" className="text-blue-700 hover:underline">
            Conditions of Use
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="text-blue-700 hover:underline">
            Privacy Notice
          </Link>.
        </p>

        <div className="border-t border-gray-200 mt-5 pt-5 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-700 hover:underline font-medium"
          >
            Sign in
          </Link>
        </div>

      </div>

      <p className="text-xs text-gray-500 mt-8">
        © {new Date().getFullYear()} Itnahs
      </p>

    </div>
  );
}

export default Register;
