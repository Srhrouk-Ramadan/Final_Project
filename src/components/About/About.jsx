
import React from 'react';
import { Link } from 'react-router-dom';
import {  FaShoppingBag } from 'react-icons/fa';
import image from '../../assets/image1.jpg';

function About() {
  return (
    <div className="container py-3">
      <div className="row align-items-center g-4">
        <div className="col-lg-5">
          <img 
            src={image} 
            alt="About Us" 
            className="img-fluid rounded-3 shadow-sm w-100" />
        </div>

        <div className="col-lg-7">
          <div className=" p-4 p-md-5 rounded-3 shadow-sm">
            <h3 className="text-primary mb-4 fs-2 fw-bold ">About Us</h3>
            <p className="fs-5">
              <strong>My React Web-Store</strong> is more than just an online shop - we're a team of passionate tech enthusiasts dedicated to helping you find the perfect products.
            </p>
            <p className="mb-4 fs-5">
              Since our launch in <strong>July 2025</strong>, we've been committed to offering high-quality electronics, accessories, and gadgets at competitive prices. Every product is carefully selected and tested to meet our high standards.
            </p>
           <div>
           <h3 className="text-primary mt-5 mb-3 fw-bold">Why Choose Us?</h3>
           <ul className="fs-5 ps-3">
              <li> Wide range of top-rated products</li>
             <li> Fast and secure checkout</li>
             <li> Friendly and responsive customer support</li>
             <li> Easy returns and refund policy</li>
             <li> Trusted by hundreds of happy customers</li>
          </ul>
          </div>
            <div className="d-flex gap-3 mt-4 ">
              <Link to="/products" 
                className="btn btn-primary btn-lg px-4 py-2 d-flex align-items-center">
                <FaShoppingBag className="me-2" /> Shop Now </Link>

              <Link  to="/contact" 
                className="btn btn-outline-primary btn-lg px-4 py-2 ">  Contact Us </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;