import React, { useState, useEffect } from "react";
import CheckoutButton from './CheckoutButton';
import PaymentButton from './PaymentButton';
import { Link } from 'react-router-dom';
const MemberDashboard = ({ products, isAdmin }) => {
  const navigate = window.location ? (path) => { window.location.href = path; } : () => {};
  const handleSignOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('is_admin');
    localStorage.removeItem('member_cart');
    navigate('/');
  };
   const [orderId, setOrderId] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [allProducts, setAllProducts] = useState(products);

  const fetchCartItems = () => {
    const token = localStorage.getItem('token');
     const authHeader = token.startsWith("Bearer ") ? token : `Bearer ${token}`;
    fetch('http://localhost:3000/cart_all_items', {
      headers: {
        Authorization: authHeader
      }
    })
      .then((res) => {
          if (res.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/';
          return;
          };
        if (!res.ok) throw new Error('Failed to fetch cart items');
        return res.json();

      })
      .then((data) => setCartItems(data))
      .catch((error) => console.error('Error fetching cart items:', error));
  };

  useEffect(() => {
    if (!products || products.length === 0) {
       const token = localStorage.getItem('token');
     const authHeader = token.startsWith("Bearer ") ? token : `Bearer ${token}`;
     console.log("Fetching products with auth header:", authHeader);
      fetch('http://localhost:3000/products', {
      headers: {
        Authorization: authHeader
      }
    })

        .then((res) => {
          if (res.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/';
          return;
          }
          if (!res.ok) throw new Error('Failed to fetch products');
          return res.json();
        })
        .then((data) => setAllProducts(data))
        .catch(() => setAllProducts([]));
    } else {
      setAllProducts(products);
    }

    fetchCartItems(); // Initial cart load
  }, [products]);

  const addToCart = (product) => {
    const token = localStorage.getItem('token');
    const authHeader = token.startsWith("Bearer ") ? token : `Bearer ${token}`;

    fetch('http://localhost:3000/carts/add_item', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authHeader
      },
      body: JSON.stringify({ product_id: product.id })
    })
      .then(response => {
        if (!response.ok) throw new Error('Failed to add to cart');
        return response.json();
      })
      .then(() => fetchCartItems())
      .catch(error => console.error('Error adding to cart:', error));
  };

  const increaseCartQty = (cartItem) => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/cart_items/${cartItem.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token
      },
      body: JSON.stringify({ quantity: cartItem.quantity + 1 })
    })
      .then(() => fetchCartItems())
      .catch(error => console.error('Error increasing quantity:', error));
  };

  const decreaseCartQty = (cartItem) => {
    const token = localStorage.getItem('token');
    const newQty = cartItem.quantity - 1;

    if (newQty <= 0) {
      fetch(`http://localhost:3000/cart_items/${cartItem.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: token
        }
      })
        .then(() => fetchCartItems())
        .catch(err => console.error('Error deleting item:', err));
    } else {
      fetch(`http://localhost:3000/cart_items/${cartItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token
        },
        body: JSON.stringify({ quantity: newQty })
      })
        .then(() => fetchCartItems())
        .catch(err => console.error('Error decreasing qty:', err));
    }
  };

  const removeFromCart = (cartItemId) => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/cart_items/${cartItemId}`, {
      method: 'DELETE',
      headers: {
        Authorization: token
      }
    })
      .then(() => fetchCartItems())
      .catch(err => console.error('Error removing from cart:', err));
  };

  const handleCartClick = () => setShowCart(true);
  const handleCloseCart = () => setShowCart(false);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <a className="navbar-brand d-flex align-items-center" href={isAdmin ? "/dashboard_admin" : "/dashboard_member"}>
            <span style={{ display: 'inline-flex', alignItems: 'center', marginRight: 10 }}>
               <img src="/images/logo.png" alt="Hotel Booking Logo" style={{ width: 80 }} />
            </span>
            <span>Member</span>
          </a>
          <div className="d-flex align-items-center ms-auto">
        
              <Link to="/orders" className="btn btn-outline-light d-flex align-items-center me-2 position-relative">Your Orders</Link>
           
            <button
              className="btn btn-outline-light d-flex align-items-center me-2 position-relative"
              onClick={handleCartClick}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-cart" viewBox="0 0 16 16">
                <path d="M0 1.5A.5.5 0 0 1 .5 1h1a.5.5 0 0 1 .485.379L2.89 6H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 15H4a.5.5 0 0 1-.491-.408L1.01 2H.5a.5.5 0 0 1-.5-.5zm3.14 5l1.25 6h7.22l1.25-6H3.14z"/>
              </svg>
              <span className="ms-2">Cart</span>
              {totalQuantity > 0 && (
                <span className="badge bg-danger ms-2 position-absolute top-0 start-100 translate-middle">
                  {totalQuantity}
                </span>
              )}
            </button>
            <button className="btn btn-outline-danger ms-2" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row justify-content-center">
          {allProducts && allProducts.length > 0 ? (
            allProducts.map((product) => {
              const cartItem = cartItems.find((item) => item.product_id === product.id);

              return (
                <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                  <div className="card shadow-lg h-100 border-0">
                    <div className="card-body">
                      {product.image_url && (
                        <img src={product.image_url} alt={product.name} className="img-fluid mb-3 rounded" style={{ height: '150px', objectFit: 'cover' }} />
                      )}
                      <h5 className="card-title text-primary fw-bold">{product.name}</h5>
                      <p className="card-text mb-1"><strong>Price:</strong> ₹{product.price}</p>
                      <p className="card-text"><strong>Category:</strong> {product.category_name}</p>
                    </div>
                    <div className="card-footer bg-white border-0 text-center">
                      {!cartItem ? (
                        <button className="btn btn-success btn-sm" onClick={() => addToCart(product)}>Add to Cart</button>
                      ) : (
                        <div className="d-flex justify-content-center align-items-center gap-2">
                          <button className="btn btn-outline-danger btn-sm" onClick={() => decreaseCartQty(cartItem)}>-</button>
                          <span className="fw-bold">{cartItem.quantity}</span>
                          <button className="btn btn-outline-success btn-sm" onClick={() => increaseCartQty(cartItem)}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="alert alert-info text-center my-5">No products found.</div>
          )}
        </div>

        {showCart && (
          <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Your Cart</h5>
                  <button type="button" className="btn-close" onClick={handleCloseCart}></button>
                </div>
                <div className="modal-body">
                  {cartItems.length === 0 ? (
                    <div className="alert alert-info text-center">Your cart is empty.</div>
                  ) : (
                    <ul className="list-group">
                      {cartItems.map((item) => (
                        <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                          <span>
                            <img src={item.image_url} alt={item.name} style={{ width: '100px' }} />
                            <strong>{item.name}</strong> (₹{item.price})
                            <span className="badge bg-primary ms-2">Qty: {item.quantity}</span>
                          </span>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
                        </li>
                      ))}
                    </ul>
                    
                  )}
                {/* </div>
                  <div className="p-4 bg-white rounded shadow w-full max-w-md mx-auto text-center"> */}
      
    </div>
                <div className="modal-footer">
                  {!orderId ? (
                   <CheckoutButton cart={cartItems} onOrderCreated={(id) => setOrderId(id)} />

                  ) : (
                    <PaymentButton orderId={orderId} />
               
       )}
                  <button type="button" className="btn btn-secondary" onClick={handleCloseCart}>Close</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="bg-primary text-white text-center py-3 mt-auto">
        <div className="container">
          <span>&copy; {new Date().getFullYear()} Foodmart. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default MemberDashboard;
