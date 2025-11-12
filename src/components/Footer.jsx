import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Use cases</h4>
          <ul>
            <li>UI design</li>
            <li>UX design</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Explore</h4>
          <ul>
            <li>Design</li>
            <li>Prototyping</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li>Blog</li>
            <li>Best practices</li>
          </ul>
        </div>
      </div>
      <div className="footer-social">
        <span className="social-icon">𝕏</span>
        <span className="social-icon">📷</span>
        <span className="social-icon">📧</span>
        <span className="social-icon">💼</span>
      </div>
    </footer>
  );
};

export default Footer;
