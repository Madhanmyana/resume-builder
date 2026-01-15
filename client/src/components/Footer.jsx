import { GraduationCap, Instagram, Linkedin, Github } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <GraduationCap size={24} />
                        <span className="footer-title">Back<span className="accent">Benchers</span></span>
                    </div>
                    <p className="footer-description">
                        The ultimate open-source library for engineers. Free notes, syllabus copies,
                        and high-quality resources. Now with an intelligent Resume Builder.
                    </p>
                </div>

                <div className="footer-social">
                    <h3 className="footer-heading">Connect With Us</h3>
                    <div className="social-links">
                        <a href="#" className="social-link"><Instagram size={18} /></a>
                        <a href="#" className="social-link"><Linkedin size={18} /></a>
                        <a href="#" className="social-link"><Github size={18} /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    DESIGNED & DEVELOPED BY <span className="accent">NARENDRA YENAGANDULA</span> & <span className="accent">MADHAN MYANA</span>
                </p>
            </div>
        </footer>
    );
}
