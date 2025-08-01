
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaInfoCircle } from 'react-icons/fa';
import style from '../Home/Home.module.css'
function Home() {
  return (
    <div className={style.background}>
    <div className="py-5 d-flex justify-content-center align-items-center my-5" >
      <div className="container text-center py-5 my-5">
        <h1 className="display-4 mb-4 fw-bold text-primary my-5 text-center">
          Welcome to React Web-Store!
        </h1>
        
        <p className="lead mb-4 fs-4 text-secondary">
          This is a simple React application built with Vite, Bootstrap, and Fake Store API.
          <br/>
          Discover premium products at unbeatable prices.
        </p>

        <div className="d-flex justify-content-center gap-3 mt-5">
          <Link to="/products" 
            className="btn bg-primary text-light btn-lg px-4 py-2 fw-bold d-flex align-items-center" >
            <FaShoppingBag className="me-2" /> Browse Products</Link>
          
          <Link to="/" 
            className="btn btn-outline-primary btn-lg px-4 py-2 fw-bold d-flex align-items-center">
            <FaInfoCircle className="me-2" /> Learn More </Link>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Home;