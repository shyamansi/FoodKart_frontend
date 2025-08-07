import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import 'bootstrap/dist/css/bootstrap.min.css';

const ProductList = ({isAdmin}) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
      const token = localStorage.getItem('token');
    fetch('http://localhost:3000/products', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then((data) => {
        console.log("myimagedata" ,data)
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleEdit = (product) => {
    navigate(`/update_product/${product.id}`);
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
         const token = localStorage.getItem('token');
      fetch(`http://localhost:3000/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        method: 'DELETE',
      })
        .then((res) => {
          if (!res.ok) throw new Error('Failed to delete product');
          return res.json();
        })
        .then(() => {
          setProducts((prev) => prev.filter((p) => p.id !== productId));
        })
        .catch((err) => {
          setError(err.message);
        });
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Header/Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
            <a className="navbar-brand d-flex align-items-center" href={isAdmin ? "/dashboard_admin" : "/dashboard_member"}>
           <span style={{ display: 'inline-fle  x', alignItems: 'center', marginRight: 10 }}>
             <img src="/images/logo.png" alt="Hotel Booking Logo" style={{ width: 80 }} />  
           </span>
           <span>Admin</span>
         </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="/add_product">Add Product</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/product_list">List Product</a>
              </li>
              <li className="nav-item">
                <button
                  className="btn btn-outline-light ms-3"
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.href = '/';
                  }}
                >
                  Sign Out
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-5">
        <h2 className="text-center mb-4 text-primary fw-bold">Product List</h2>
        {loading ? (
          <div className="d-flex justify-content-center my-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-danger text-center my-5" role="alert">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="alert alert-info text-center my-5" role="alert">
            No products found.
          </div>
        ) : (
          <div className="row justify-content-center">
            {products.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    {product.image_url && (
  <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover', marginBottom: '10px', borderRadius: '8px' }} />
)}
                    <h5 className="card-title text-primary fw-bold">{product.name}</h5>
                    <p className="card-text mb-1"><strong>Price:</strong> ₹{product.price}</p>
                    <p className="card-text"><strong>Category:</strong> {product.category_name}</p>
                  </div>
                  <div className="card-footer bg-white border-0 d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => handleEdit(product)}
                      title="Edit"
                    >
                      <EditIcon fontSize="small" /> Edit
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(product.id)}
                      title="Delete"
                    >
                      <DeleteIcon fontSize="small" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3 mt-auto">
        <div className="container">
          <span>&copy; {new Date().getFullYear()} Foodmart. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

export default ProductList;
