import React from "react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer-main">
      <div className="footer-row-top">
        <div className="footer-newsletter">
          <div className="footer-title">BE THE FIRST TO KNOW</div>
          <div className="footer-subtitle">
            Sign up for updates from mettä muse.
          </div>
          <form className="footer-form">
            <input type="email" placeholder="Enter your email" className="footer-input" />
            <button className="footer-btn" type="submit">SUBSCRIBE</button>
          </form>
        </div>
        <div className="footer-contact">
          <div className="footer-title">CONTACT US</div>
          <div className="footer-contact-info">
            +44 221 133 5360<br />
            customercare@mettamuse.com
          </div>
          <div className="footer-title small">CURRENCY</div>
          <div className="footer-currency"><span role="img" aria-label="earth globe">🌐</span> USD</div>
          <div className="footer-currency-note">
            Transactions will be completed in Euros and a currency reference is available on hover.
          </div>
        </div>
      </div>
      <div className="footer-row-links">
        <div className="footer-links-col">
          <div className="footer-links-title">mett&#228; muse</div>
          <div className="footer-link">About Us</div>
          <div className="footer-link">Stories</div>
          <div className="footer-link">Artisans</div>
          <div className="footer-link">Boutiques</div>
          <div className="footer-link">Contact Us</div>
          <div className="footer-link">EU Compliances Docs</div>
        </div>
        <div className="footer-links-col">
          <div className="footer-links-title">QUICK LINKS</div>
          <div className="footer-link">Orders &amp; Shipping</div>
          <div className="footer-link">Join/Login as a Seller</div>
          <div className="footer-link">Payment &amp; Pricing</div>
          <div className="footer-link">Return &amp; Refunds</div>
          <div className="footer-link">FAQs</div>
          <div className="footer-link">Privacy Policy</div>
          <div className="footer-link">Terms &amp; Conditions</div>
        </div>
        <div className="footer-links-col">
          <div className="footer-links-title">FOLLOW US</div>
          <div className="footer-social">
            <span className="footer-icon">◎</span>
            <span className="footer-icon">🔗</span>
          </div>
        </div>
        <div className="footer-links-col">
          <div className="footer-links-title">mettä muse ACCEPTS</div>
          <div className="footer-pay-icons">
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Google_Pay_Logo.svg" alt="GPay" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/45/PayPal.svg" alt="PayPal" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard-logo.svg" alt="Mastercard" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Apple_Pay_logo.svg" alt="ApplePay" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Stripe_Logo%2C_revised_2016.svg" alt="Dpay" />
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        Copyright © 2023 mettamuse. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;