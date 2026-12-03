/* Header.jsx - antetul: logo, bara de cautare (primita ca children) si butonul de tema
   M v2.1.0 */
import { IoGlobeOutline } from 'react-icons/io5';
import ThemeToggle from './ThemeToggle';
import './Header.css';

export default function Header({ children }) {
  return (
    <header className="topbar">
      {/* M v2.1.0: logo-ul (patratul teal cu globul) si numele aplicatiei */}
      <div className="brand">
        <span className="brand-logo" aria-hidden="true">
          <IoGlobeOutline />
        </span>
        <h1 className="brand-name">IP Tracker</h1>
      </div>
      {/* M v2.1.0: bara de cautare, primita de la App ca children */}
      {children}
      {/* M v2.1.0: butonul de tema (ThemeToggle.jsx) */}
      <ThemeToggle />
    </header>
  );
}
