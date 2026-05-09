function Footer() {
  return (
    <footer className="footer">
      {/* TOP FOOTER LINKS */}
      <div className="footer-grid">
        <div>
          <h4>Get to Know Us</h4>
          <p>Careers</p>
          <p>Legal Notice</p>
          <p>Welcome to Amazon.co.za</p>
        </div>

        <div>
          <h4>Make Money with Us</h4>
          <p>Advertise Your Products</p>
          <p>Sell on Amazon</p>
          <p>Supply to Amazon</p>
        </div>

        <div>
          <h4>Let Us Help You</h4>
          <p>Track Packages or View Orders</p>
          <p>Shipping & Delivery</p>
          <p>Returns & Replacements</p>
          <p>Customer Service</p>
        </div>

        <div>
          <h4>Amazon Payment Methods</h4>
          <p>Payment Methods Help</p>
        </div>
      </div>

      {/* BOTTOM LEGAL */}
      <div className="footer-bottom">
        <p>
          Conditions of Use & Sale | Privacy Notice | Cookies Notice | Legal
          Notice | Interest-Based Ads Notice
        </p>
        <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
}

export default Footer;
