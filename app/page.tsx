import Marquee from "@/components/Marquee";
import ServicesCarousel from "@/components/ServicesCarousel";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroHalo}>
            <h2 className={styles.heroTitle}>Elevate Your<br/><em>Aesthetic</em></h2>
          </div>
          <p className={styles.heroDesc}>Experience unparalleled luxury styling at Mumbai's premier destination.</p>
          
          <div className={styles.ratingBadge}>
            <span className={styles.star}>★</span> 3.9 <span className={styles.reviews}>from 1,132 reviews</span>
          </div>

          <div className={styles.ctaWrapper}>
            <Link href="/contact" className="btn-primary">Book an Appointment</Link>
          </div>
        </div>
      </section>

      <Marquee />

      <ServicesCarousel />
    </div>
  );
}
