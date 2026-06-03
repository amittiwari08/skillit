import axios from "axios";
import { useNavigate } from "react-router-dom";

function Payment() {

  const navigate = useNavigate();

  const handlePayment = async () => {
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

      <div className="bg-white p-10 rounded-2xl shadow-lg w-[400px] text-center">

        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Complete Payment
        </h1>

        <p className="text-gray-600 mb-6">
          Unlock full access to Skillit platform 🚀
        </p>

        <div className="bg-gray-100 p-5 rounded-xl mb-6">
          <h2 className="text-2xl font-bold">
            ₹499
          </h2>

          <p className="text-gray-500">
            One Time Payment
          </p>
        </div>

        <button
          onClick={handlePayment}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default Payment;