"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Amiri } from "next/font/google";
import { authClient } from "../lib/auth-client";

const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"] });

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/all-books", label: "All Books" },
    { href: "/add-book", label: "Add Book" },
    { href: "/my-books", label: "My Books" },
    { href: "/my-borrow", label: "My Borrow" },
];

const css = `
.nav-header { position: sticky; top: 0; z-index: 50; padding: 12px 16px; }
.nav-bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; max-width: 1200px; margin: 0 auto; padding: 10px 20px; background: rgba(255,255,255,0.06); border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
.nav-logo { justify-self: start; display: flex; align-items: center; gap: 8px; text-decoration: none; color: #d4af37; }
.nav-arabic { font-size: 34px; font-weight: 700; line-height: 1.2; }
.nav-name { font-size: 22px; }
.nav-menu { display: contents; }
.nav-links { display: flex; gap: 6px; list-style: none; margin: 0; padding: 0; }
.nav-link, .nav-signin, .nav-signup { display: block; padding: 8px 12px; border: 1px solid transparent; border-radius: 8px; text-decoration: none; text-align: center; white-space: nowrap; color: #f5efdc; }
.nav-link:hover, .nav-link.active { color: #d4af37; background: rgba(212,175,55,0.12); }
.nav-auth { justify-self: end; display: flex; gap: 10px; }
.nav-signin { border-color: #d4af37; }
.nav-signin:hover { background: rgba(212,175,55,0.12); }
.nav-signup { background: #d4af37; color: #06251f; }
.nav-signup:hover { background: #e6c458; }
.nav-user { justify-self: end; display: flex; align-items: center; gap: 10px; }
.nav-avatar { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; border: 2px solid #d4af37; }
.nav-avatar-letter { display: flex; align-items: center; justify-content: center; background: rgba(212,175,55,0.15); color: #d4af37; font-weight: 700; }
.nav-username { color: #f5efdc; white-space: nowrap; }
.nav-signout { display: flex; align-items: center; justify-content: center; padding: 8px; background: transparent; border: 1px solid #d4af37; border-radius: 8px; color: #d4af37; cursor: pointer; }
.nav-signout:hover { background: #d4af37; color: #06251f; }
.nav-toggle { display: none; justify-self: end; background: transparent; border: 1px solid #d4af37; border-radius: 8px; color: #d4af37; font-size: 20px; padding: 6px 12px; cursor: pointer; }
@media (max-width: 1024px) {
    .nav-bar { grid-template-columns: 1fr auto; }
    .nav-toggle { display: block; }
    .nav-menu { display: none; grid-column: 1 / -1; }
    .nav-menu.open { display: flex; flex-direction: column; gap: 12px; }
    .nav-links { flex-direction: column; }
    .nav-auth { justify-self: stretch; flex-direction: column; }
    .nav-user { justify-self: stretch; justify-content: center; }
}
`;

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const closeMenu = () => setIsOpen(false);

    // user session coming
    const {data:session} = authClient.useSession()
    const user = session?.user;
    // console.log(user)

    const handleSignout = async () =>{
        await authClient.signOut();
    }




    return (
        <header className="nav-header">
            <style>{css}</style>

            <nav className="nav-bar">
                <Link href="/" className={`nav-logo ${amiri.className}`} onClick={closeMenu}>
                    <span lang="ar" dir="rtl" className="nav-arabic">اقرأ</span>
                    <span className="nav-name">Iqra</span>
                </Link>

                <button
                    type="button"
                    className="nav-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? "✕" : "☰"}
                </button>

                <div className={`nav-menu ${isOpen ? "open" : ""}`}>
                    <ul className="nav-links">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={closeMenu}
                                    className={`nav-link ${pathname === link.href ? "active" : ""}`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>



{/* morning code  */}
                    {
                        user ?(
    <div className="nav-user">
        {user.image ? (
            <img className="nav-avatar" src={user.image} alt={user.name} />
        ) : (
            <span className="nav-avatar nav-avatar-letter">
                {user.name?.charAt(0).toUpperCase()}
            </span>
        )}

        <span className="nav-username">{user.name}</span>

        <button
            type="button"
            className="nav-signout"
            aria-label="Sign out"
            title="Sign out"
            onClick={handleSignout}
            // TODO: add sign out functionality
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
        </button>
    </div>
) 

                        
                        :

                        
                        <>   <div className="nav-auth">
                        <Link href="/signin" className="nav-signin" onClick={closeMenu}>Sign In</Link>
                        <Link href="/signup" className="nav-signup" onClick={closeMenu}>Sign Up</Link>
                    </div></>
                    }



                </div>
            </nav>
        </header>
    );
};

export default Navbar;