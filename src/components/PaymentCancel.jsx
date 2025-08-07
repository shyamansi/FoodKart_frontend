// src/components/PaymentCancel.jsx
import React from 'react';
import { XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PaymentCancel = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-md">
        <XCircle className="text-red-500 mx-auto mb-4" size={48} />
        <h2 className="text-2xl font-bold text-red-600">Payment Cancelled</h2>
        <p className="mt-2 text-gray-600">
          Oops! It looks like your payment was cancelled or failed.
        </p>
        <button
          onClick={() => navigate('/cart')}
          className="mt-6 px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
        >
          Return to Cart
        </button>
      </div>
    </div>
  );
};

export default PaymentCancel;
