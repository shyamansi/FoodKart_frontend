import React from 'react';
import { ToastContainer } from 'react-toastify';
const PaymentButton = ({ orderId }) => {
 const handlePayment = () => {
  fetch('http://localhost:3000/create_order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: localStorage.getItem('token')
    }
  })
    .then(res => res.json())
    .then(data => {
      const options = {
        key: "RAZORPAY_KEY_ID",
        amount: data.amount,
        currency: "INR",
        name: "FoodMart",
        description: "Order Payment",
        order_id: data.razorpay_order_id,
        handler: function (response) {
         alert("Payment Success!");
          // Optional: call backend to confirm payment
        },
        prefill: {
          name: data.user.name,
          email: data.user.email
        },
        theme: {
          color: "#3399cc"
        }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    })
    .catch(err => alert("Payment failed"));
};

  return (
   <div className="d-flex">
  
    <button type="button" className="btn btn-success ms-auto" onClick={handlePayment}>Pay Now</button>
</div>
  );
};

export default PaymentButton;
