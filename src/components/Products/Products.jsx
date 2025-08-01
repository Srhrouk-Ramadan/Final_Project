
import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart,FaInfoCircle,FaStar } from 'react-icons/fa';
import Loader from '../Loader/Loader';
import { getProducts } from '../Api/api';
import style from '../Products/Products.module.css'

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      }
       catch (error) {
        console.error('Failed to fetch products:', error);
        setProducts([]);
      } 
        setLoading(false);
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container py-5 text-center">
      <h2 className="text-center mb-5 fw-bold text-primary position-relative"> Our Store Collection </h2>

      <div className="row g-4">
        {
        products.map((product) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <div className="card h-100 border-0 shadow-sm">
              
              <div className="p-3 bg-light d-flex align-items-center justify-content-center" >
                <img src={product.image} alt={product.title} className={style.img} />
              </div>

              <div className="card-body d-flex flex-column">
                <h3 className="card-title fs-6 mb-2 text-truncate-2"> {product.title} </h3>

                <div className="d-flex justify-content-center">
                  <span className="text-primary fw-bold">${product.price}</span>
                 
                </div>

                <div className="d-flex gap-3 mt-3 justify-content-center">
                  <Link  to={`/products/${product.id}`} className="btn btn-primary">
                   <FaInfoCircle/> View Details
                  </Link>

                  <Link to="/cart" className="btn btn-outline-success">
                    <FaShoppingCart /> Add to cart
                  </Link>
                
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
