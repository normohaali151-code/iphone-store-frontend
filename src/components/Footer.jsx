import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2> iPhone Store</h2>
          <p>Your destination for premium iPhones.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/my-orders">My Orders</Link>
        </div>

        <div>
          <h3>Customer Support</h3>
          <p>Quality Products</p>
          <p>Customer Service</p>
          <p>Secure Shopping</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} iPhone Store. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;