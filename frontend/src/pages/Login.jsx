import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "https://skillit-backend-q2x5.onrender.com/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);

     

      if (!res.data.user.isPaid) {
        navigate("/payment");
      } else if (!res.data.user.isOnboarded) {
        navigate("/onboarding");
      } else {
        if (!res.data.user.isPaid) {
  navigate("/payment");
}
else if (!res.data.user.isOnboarded) {
  navigate("/onboarding");
}
else {
  navigate("/dashboard");
}
      }

    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-[350px]"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Welcome Back
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded-lg outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded-lg outline-none"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <Link
            to="/"
            className="text-blue-600 font-semibold"
          >
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;