import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, CircuitBoard, FlaskConical, LayoutDashboard, Menu, Trophy, X } from 'lucide-react';
import Logo from './Logo';
import { useProgress } from '../context/ProgressContext';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/components', label: 'Components', icon: CircuitBoard },
  { to: '/experiments', label: 'Experiments', icon: FlaskConical },
  { to: '/lessons', label: 'Lessons', icon: BookOpen },
  { to: '/quiz', label: 'Quiz', icon: Trophy },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { progress } = useProgress();

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Logo />
        <button className="mobile-menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="main-nav-links" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>
          {open ? <X /> : <Menu />}
        </button>
        <div id="main-nav-links" className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              <Icon size={17} /> {label}
            </NavLink>
          ))}
          <NavLink className="class-pill" to="/dashboard" onClick={() => setOpen(false)} aria-label={`Selected class ${progress.selectedClass}. Change class`}>
            Class {progress.selectedClass}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
