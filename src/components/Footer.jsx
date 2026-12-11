import { Code2, Heart, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>A safe, browser-based classroom lab for curious young makers.</p>
          <span><Heart size={15} fill="currentColor" /> Made for learning</span>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/components">Component library</Link>
          <Link to="/experiments">Virtual experiments</Link>
          <Link to="/lessons">Coding lessons</Link>
        </div>
        <div>
          <h3>Your learning</h3>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/quiz">Knowledge quiz</Link>
          <Link to="/progress">Progress & badges</Link>
        </div>
        <div>
          <h3>About this lab</h3>
          <p>Simulations are educational models. No real hardware or Wi-Fi devices are connected.</p>
          <div className="footer-icons" aria-label="Project information"><span aria-label="Frontend source project"><Code2 /></span><span aria-label="Email unavailable in local app"><Mail /></span></div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Virtual IoT & Robotics Learning Lab</span><span>Progress stays in this browser</span></div>
    </footer>
  );
}
