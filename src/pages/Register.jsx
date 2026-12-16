import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Please enter your first name.";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Please enter your last name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Please enter a password.";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    return newErrors;
  };

const handleSubmit = async (event) => {
  event.preventDefault();

  const validationErrors = validateForm();

  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    return;
  }

  try {
    const name = `${formData.firstName.trim()} ${formData.lastName.trim()}`;

    const response = await fetch(
      "http://localhost:5000/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email: formData.email.trim(),
          password: formData.password,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Registration failed."
      );
    }

    alert("🎉 Account created successfully!");

    navigate("/login");

  } catch (error) {
    console.error("Registration error:", error);

    alert(error.message);
  }
};

  return (
    <main className="min-h-screen bg-purple-50 px-6 py-16">

      <div className="mx-auto max-w-md">

        {/* HEADER */}

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            SOLLI KIDS
          </p>

          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="mt-3 text-gray-600">
            Join SOLLI KIDS and start shopping.
          </p>

        </div>


        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-3xl bg-white p-7 shadow-sm sm:p-8"
        >

          {/* FIRST NAME */}

          <div>
            <label className="text-sm font-semibold text-gray-700">
              First Name
            </label>

            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter your first name"
              className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-purple-500 ${
                errors.firstName
                  ? "border-red-400"
                  : "border-gray-200"
              }`}
            />

            {errors.firstName && (
              <p className="mt-2 text-sm text-red-500">
                {errors.firstName}
              </p>
            )}
          </div>


          {/* LAST NAME */}

          <div className="mt-5">

            <label className="text-sm font-semibold text-gray-700">
              Last Name
            </label>

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter your last name"
              className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-purple-500 ${
                errors.lastName
                  ? "border-red-400"
                  : "border-gray-200"
              }`}
            />

            {errors.lastName && (
              <p className="mt-2 text-sm text-red-500">
                {errors.lastName}
              </p>
            )}

          </div>


          {/* EMAIL */}

          <div className="mt-5">

            <label className="text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-purple-500 ${
                errors.email
                  ? "border-red-400"
                  : "border-gray-200"
              }`}
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-500">
                {errors.email}
              </p>
            )}

          </div>


          {/* PASSWORD */}

          <div className="mt-5">

            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-purple-500 ${
                errors.password
                  ? "border-red-400"
                  : "border-gray-200"
              }`}
            />

            {errors.password && (
              <p className="mt-2 text-sm text-red-500">
                {errors.password}
              </p>
            )}

          </div>


          {/* CONFIRM PASSWORD */}

          <div className="mt-5">

            <label className="text-sm font-semibold text-gray-700">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-purple-500 ${
                errors.confirmPassword
                  ? "border-red-400"
                  : "border-gray-200"
              }`}
            />

            {errors.confirmPassword && (
              <p className="mt-2 text-sm text-red-500">
                {errors.confirmPassword}
              </p>
            )}

          </div>


          {/* SUBMIT */}

          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-purple-600 py-3.5 font-semibold text-white transition hover:bg-purple-700"
          >
            Create Account
          </button>


          {/* LOGIN */}

          <p className="mt-6 text-center text-sm text-gray-600">

            Already have an account?{" "}

            <Link
              to="/login"
              className="font-semibold text-purple-600 hover:text-purple-700"
            >
              Login
            </Link>

          </p>

        </form>

      </div>

    </main>
  );
}

export default Register;