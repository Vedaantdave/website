"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={`${styles.navHeader} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <Link href="/">
            <h1 className={`${styles.logoText} logo-shimmer`}>Billionhair</h1>
          </Link>
          <span className={styles.logoSub}>UNISEX SALON</span>
        </div>
        
        <nav className={styles.navMenu}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              className={`${styles.navLink} ${pathname === link.path ? styles.active : ""}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        
        <Link href="/contact" className="btn-primary" style={{ padding: "10px 24px", fontSize: "0.85rem" }}>
          Book Now
        </Link>
      </div>
    </header>
  );
}
