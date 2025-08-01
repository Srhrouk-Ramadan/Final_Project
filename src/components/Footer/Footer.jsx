import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook,  FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import style from '../Footer/Footer.module.css'
function Footer() {
  return (
  
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row text-center text-md-start">

         
          <div className="col-md-3 mb-4">
            <h4 className="fw-bold text-center">React Web-Store</h4>
            <p className="small text-center">Your trusted online shop for great products at amazing prices.</p>
          </div>

         
          <div className="col-md-3 mb-4 text-center">
            <h5 className="fw-bold">Quick Links</h5>
            <div className={style.fott}>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-light text-decoration-none">Home</Link></li>
              <li><Link to="/products" className="text-light text-decoration-none">Products</Link></li>
              <li><Link to="/about" className="text-light text-decoration-none">About</Link></li>
              <li><Link to="/contact" className="text-light text-decoration-none">Contact</Link></li>
          </ul>
          </div>
          </div>

          <div className="col-md-3 mb-4 text-center">
            <h5 className="fw-bold">Follow Us</h5>
           
            <div className="d-flex gap-3 justify-content-center text-center">
              <a href="#" className="text-light fs-5"><FaFacebook /></a>
              <a href="#" className="text-light fs-5"><FaInstagram /></a>
              <a href="#" className="text-light fs-5"><FaTwitter /></a>
              <a href="#" className="text-light fs-5"><FaLinkedin /></a>
              </div>
            </div>
        
          
          <div className="col-md-3 mb-4 text-center">
            <h5 className="fw-bold">Contact Us</h5>
            <p className="mb-1 ">Email: rws72025@gmail.com</p>
            <p className="mb-1 ">Phone: +20 100 000 0000</p>
          </div>
        </div>

        <hr className="border-secondary" />
        <p className="text-center small mb-1">&copy; 2025 React Web-Store. All rights reserved.</p>
      </div>
      
    </footer>
  
  );
}

export default Footer;
