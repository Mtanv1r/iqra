import React from 'react';
import Link from "next/link";
import { Amiri } from "next/font/google";

const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"] });

const socialLinks = [
    { href: "https://facebook.com", label: "Facebook" },
    { href: "https://instagram.com", label: "Instagram" },
    { href: "https://youtube.com", label: "YouTube" },
    { href: "https://github.com", label: "GitHub" },
];

const css = `
.footer { padding: 12px 16px; }
.footer-box { max-width: 1200px; margin: 0 auto; padding: 28px 24px 16px; background: rgba(255,255,255,0.06); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5efdc; }
.footer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.footer-logo { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; color: #d4af37; }
.footer-arabic { font-size: 34px; font-weight: 700; line-height: 1.2; }
.footer-name { font-size: 22px; }
.footer-title { margin: 0 0 12px; font-size: 18px; color: #d4af37; }
.footer-text { margin: 8px 0; font-size: 14px; line-height: 1.7; }
.footer-social { display: flex; flex-wrap: wrap; gap: 10px; }
.footer-social a { padding: 6px 12px; border: 1px solid rgba(212,175,55,0.5); border-radius: 8px; font-size: 14px; text-decoration: none; color: #f5efdc; }
.footer-social a:hover { background: #d4af37; color: #06251f; }
.footer-contact { color: inherit; text-decoration: none; }
.footer-contact:hover { color: #d4af37; }
.footer-copy { margin: 24px 0 0; padding-top: 16px; border-top: 1px solid rgba(212,175,55,0.25); text-align: center; font-size: 13px; }
@media (max-width: 768px) {
    .footer-grid { grid-template-columns: 1fr; text-align: center; }
    .footer-social { justify-content: center; }
}
`;

const Footer = () => {
    return (
        <footer className="footer">
            <style>{css}</style>

            <div className="footer-box">
                <div className="footer-grid">
                    <div>
                        <Link href="/" className={`footer-logo ${amiri.className}`}>
                            <span lang="ar" dir="rtl" className="footer-arabic">اقرأ</span>
                            <span className="footer-name">Iqra</span>
                        </Link>
                        <p className="footer-text">
                            A place to add, read and borrow books of many kinds, and grow in knowledge.
                        </p>
                    </div>

                    <div>
                        <h3 className="footer-title">Contact Us</h3>
                        <p className="footer-text">
                            <a href="mailto:info@example.com" className="footer-contact">info@example.com</a>
                        </p>
                        <p className="footer-text">+880 1XXX-XXXXXX</p>
                        <p className="footer-text">Noakhali, Bangladesh</p>
                    </div>

                    <div>
                        <h3 className="footer-title">Follow Us</h3>
                        <div className="footer-social">
                            {socialLinks.map((social) => (
                                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="footer-copy">
                    © {new Date().getFullYear()} Iqra. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;