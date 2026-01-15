import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';
import './NavBar.css';

export default function NavBar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <nav className="navbar">
                <Link to="/" className="navbar-brand">
                    <div className="navbar-logo">
                        <GraduationCap size={22} />
                    </div>
                    <div className="navbar-title">
                        <span className="navbar-title-text">Back<span className="accent">Benchers</span></span>
                        <span className="navbar-subtitle">Resume Builder</span>
                    </div>
                </Link>

                <div className="navbar-links">
                    <a href="https://btech-notes.vercel.app" className="navbar-link">Home</a>
                    <a href="#" className="navbar-link">Results</a>
                    <div className="status-badge">
                        <span className="status-dot"></span>
                        <span>System Online</span>
                    </div>
                </div>

                <button
                    className="navbar-mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <a href="https://btech-notes.vercel.app" className="mobile-menu-link">Home</a>
                <a href="#" className="mobile-menu-link">Results</a>
            </div>
        </>
    );
}
