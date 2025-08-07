import React from "react";
import { loadStripe } from "@stripe/stripe-js";

// Stripe public key
const stripePromise = loadStripe("pk_test_51Rs2vQ6aJlUU0ac7R6FhLrSx9r6e4eNM72QECUocj8gO72rzXCZLkOaRxcs3C6W3rbg80pJkT40ozamHKAtigNkh00RdwZNED7");

const CheckoutButton = ({ cart }) => {
  const handleCheckout = async () => {
    // Convert cart to Stripe-friendly format
    const items = cart.map((item) => ({
      name: item.name,
      unit_amount: Math.round(item.price * 100), // price in cents
      quantity: item.quantity
    }));

    try {
      const res = await fetch("http://localhost:3000/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ items }) // ✅ send dynamic items
      });
      if (res.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/';
          return;
          }
      if (!res.ok) throw new Error("Checkout session failed");

      const { id } = await res.json();
      const stripe = await stripePromise;
      const result = await stripe.redirectToCheckout({ sessionId: id });

      if (result.error) {
        console.error("Stripe error:", result.error.message);
      }
    } catch (err) {
      console.error("Checkout failed:", err);
    }
  };

  return (
    <button className="btn btn-success" onClick={handleCheckout}>
      Checkout
    </button>
  );
};

export default CheckoutButton;
