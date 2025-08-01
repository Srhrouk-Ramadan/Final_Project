
import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaTwitter, FaInstagram,FaLinkedin } from 'react-icons/fa';


function Contact() {
  return (
    <div className="container py-5">
     <div className="row justify-content-center ">
      <div className="col-lg-8">
        <div className="bg-white p-4 p-md-5 rounded-3 shadow-sm text-center">
             <h1 className="text-primary mb-4">Contact Us</h1>
            
            <p className="fs-5 mb-4">
              We'd love to hear from you! Whether you have a question about a product, need help with an order, or just want to share feedback,
              feel free to reach out using the information below.</p>
              
            <div className="row g-4">
              <div className="col-md-4">
                <div className="p-3 border rounded-3 h-100">
                  <FaPhoneAlt className="text-primary mb-3"  />
                  <h5>Phone</h5>
                  <p className='text-primary'> +20 100 000 0000</p>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="p-3 border rounded-3 h-100">
                  <FaEnvelope className="text-primary mb-3" />
                  <h5>Email</h5>
                  <a href="#" className="text-decoration-none d-block"> rws72025@gmail.com </a>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="p-3 border rounded-3 h-100">
                  <FaMapMarkerAlt className="text-primary mb-3" />
                  <h5>Location</h5>
                  <p className="text-primary">Egypt, Cairo, El-Mokattam</p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3">
              <div className="d-flex align-items-center justify-content-center mb-3">
                <FaClock className="text-primary me-2" />
                <h5 >Working Hours: Sunday-Thursday, 9AM - 5PM</h5>
              </div>
                  <div className="mt-4 text-center">
                  <h5 className="mb-3 text-dark fw-bold">Follow Us</h5>
                  <div className="d-flex justify-content-center gap-3">
                    <a href="#" className="text-primary fs-4" aria-label="Instagram"><FaInstagram /></a>
                    <a href="#" className="text-primary fs-4" aria-label="Twitter"><FaTwitter /></a>
                    <a href="#" className="text-primary fs-4" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href="#" className="text-primary fs-4" aria-label="Facebook"><FaFacebook /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;