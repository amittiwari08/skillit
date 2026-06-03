import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Onboarding() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    college: "",
    skills: "",
    bio: "",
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

      const token = localStorage.getItem("token");

      await axios.post(
  "https://skillit-backend-q2x5.onrender.com/api/auth/payment",
  {},
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

navigate("/onboarding");

    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-[400px]"
      >

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Complete Your Profile 🚀
        </h1>

        <input
          type="text"
          name="college"
          placeholder="Enter College"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded-lg outline-none"
        />

        <input
          type="text"
          name="skills"
          placeholder="Enter Skills"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded-lg outline-none"
        />

        <textarea
          name="bio"
          placeholder="Tell us about yourself"
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded-lg outline-none h-[120px]"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}

export default Onboarding;