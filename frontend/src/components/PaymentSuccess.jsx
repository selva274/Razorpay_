import React from 'react'
import "../styles/PaymentSuccess.css"
import { useLocation, useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const query=new URLSearchParams(useLocation().search);
  const reference=query.get("reference");


  return (
    <div className="flex items-center justify-center min-h-screen bg-green-50">
      <div className="flex items-center  bg-white shadow-lg rounded-2xl p-18 text-center">
        {/* <div className="w-10 h-10 flex justify-center">
          <svg
            className="w-5 h-5 text-green-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2" 
            viewBox="0 0 22 22"
          >
            <path 
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2l4-4m6 2a9 9 0 11-18 0a9 9 0 0118 0z"
            />
          </svg>
        </div> */}
        <h1 className="text-2xl font-bold text-green-600 mb-2">
          Payment Successful 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          Your payment has been received successfully.  
          Thank you for your purchase!
        </p>
        {reference && (<p>Reference ID : {reference}</p>) }
        <button
          onClick={() => navigate("/")}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;