import React from 'react';
import { Link } from 'react-router-dom';
import style from '../NotFound/NotFound.module.css'
import { FaArrowLeft } from 'react-icons/fa';
export default function NotFound() {
  return (
      <>
  <div className={style.myclass}>
    <div className=" text-center w-50 h-50">
      <h4 className="mb-3  fs-3 text-center">
        Sorry! The page you are looking for doesnot exist.
      </h4>
      <Link to="/products" className="btn btn-outline-danger">
        <FaArrowLeft className="me-2" /> Back to Products
       </Link>
    </div>
  </div>
      </>
    );
  }
