// src/components/PaymentSuccess.jsx
import React from 'react';
import { CheckCircle2 } from 'lucide-react'; // Optional icon
import { useNavigate } from 'react-router-dom';

const PaymentSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-md">
        <CheckCircle2 className="text-green-500 mx-auto mb-4" size={48} />
        <h2 className="text-2xl font-bold text-green-600">Payment Successful</h2>
        <p className="mt-2 text-gray-600">
          Thank you for your purchase! Your order has been placed successfully.
        </p>
        <button
          onClick={() => navigate('/dashboard_member')}
          className="btn btn-success ms-auto"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
