import React from "react";
import paypalImage from "../assets/images/paypal.png"; 

const Footer = () => {
  return (
    <footer className="footer bg-light">
      <div className="container-fluid">
        <div className="row">
          {/* Contact and Social Icons */}
          <div className="col-md-3">
            <p>
              Please feel free to contact us at SmartTech@gmail.com or 634-745-7523 with any comments, concerns, or recommendations.
            </p>
            <p>
              <strong>Follow us on social media, @SmartTech on all platforms.</strong>
            </p>
          </div>

          {/* Categories */}
          <div className="col-md-2">
            <h5><strong>What we sell</strong></h5>
            <ul className="list-unstyled">
              <li><a href="/products">Products</a></li>
            </ul>
          </div>

          {/* Informations */}
          <div className="col-md-2">
            <h5><strong>Information</strong></h5>
            <ul className="list-unstyled">
              <li><a href="/authors">Authors</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="col-md-2">
            <h5><strong>Useful links</strong></h5>
            <ul className="list-unstyled">
              <li><a href="/terms">Terms and Conditions</a></li>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="col-md-3">
            <h5><strong>Receive the latest news!</strong></h5>
            <p>Subscribe to our newsletter to stay updated with new products and more.</p>
            <div className="subscribe">
              <input type="email" placeholder="Your email address" />
              <button>Subscribe</button>
            </div>
            <div className="payment-icons mt-3">
              <img
                src={paypalImage} 
                alt="Logo PayPal"
                height="30"
                width="50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Rights Reserved Footer */}
      <div className="d-flex align-items-center justify-content-center bg-white text-light p-4 mt-3">
        <h6 style={{ color: '#ff7f0e' }}>
          All rights reserved. &copy; SmartTech - 2025
        </h6>
      </div>

      {/* Inline Styles */}
      <style>{`
        .footer {
          padding: 40px 0;
          background-color: #f5f5ff;
          color: #ff7f0e; /* Changed to orange */
          font-family: 'Arial', sans-serif;
        }
        .footer a {
          color: #ff7f0e; /* Links orange */
          text-decoration: none;
        }
        .footer a:hover {
          text-decoration: underline;
        }
        .social-icons a {
          font-size: 20px;
          margin-right: 10px;
        }
        .subscribe input[type="email"] {
          border: 1px solid #ff7f0e; /* Border orange */
          border-radius: 20px;
          padding: 5px 10px;
          margin-right: 10px;
        }
        .subscribe button {
          background-color: #ff7f0e; /* Button background orange */
          border: none;
          border-radius: 20px;
          color: white;
          padding: 5px 20px;
          transition: background-color 0.3s;
        }
        .subscribe button:hover {
          background-color: #e06900; /* Slightly darker orange on hover */
        }
        .payment-icons img {
          height: 30px;
          margin-right: 10px;
        }
      `}</style>
    </footer>
  );
};

export default Footer;

