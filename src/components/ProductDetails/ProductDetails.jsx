
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaShoppingCart, FaStar } from 'react-icons/fa';
import Loader from '../Loader/Loader';
import { getProduct } from '../Api/api';
import style from '../ProductDetails/ProductDetails.module.css'

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProduct(id);
        setProduct(data);
      } 
      catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } 
        setLoading(false);
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Loader />
      </div>
    );
  }

  if (!product) {
    return (
        <div className={style.myclass}>
            <div className=" text-center w-50 h-50">
              <h4 className="mb-3  fs-3 text-center"> Sorry! the product you are looking for does not exist.</h4>
          <Link to="/products" className="btn btn-outline-danger">
            <FaArrowLeft className="me-2" /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row g-4">
        
        <div className="col-lg-6">
          <div className="bg-white p-4 rounded-3 shadow-sm h-100 d-flex align-items-center">
            <img
              src={product.image}
              alt={product.title}
              className= {style.img}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div className="bg-white p-4 rounded-3 shadow-sm h-100 d-flex flex-column">
              <h2 className="fw-bold mb-3">{product.title}</h2>
              
              <div className="d-flex flex-wrap gap-5 mb-4">
               
                <span className="badge bg-warning px-3 py-2">
                  {product.category}
                </span>
                 <div className=" d-flex gap-2">
                  <FaStar className="text-warning " />
                  <span className="text-dark ">{product.rating.rate }</span>
              </div>
              </div>

              <h3 className="text-primary fw-bold mb-4">${product.price}</h3>
              <p className="fs-5 mb-4">{product.description}</p>
        
            <div className="d-flex flex-wrap gap-3 mt-auto">
              <Link to='/cartt' className="btn btn-success flex-grow-1 py-2">
                <FaShoppingCart className="me-2" />  Add to Cart </Link>

              <Link to="/products" className="btn btn-outline-primary flex-grow-1 py-2">
              <FaArrowLeft className="me-2" />  Back to Products </Link>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;