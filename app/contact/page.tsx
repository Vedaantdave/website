"use client";

import { useState } from "react";
import styles from "./contact.module.css";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container page-container">
      <h1 className="section-title">Book an <em>Appointment</em></h1>
      
      <div className={styles.perspectiveScene}>
        <div className={`${styles.flipCard} ${submitted ? styles.isFlipped : ''}`}>
          
          <div className={styles.cardFaceFront}>
            <form onSubmit={handleSubmit}>
               <div className="form-group">
                 <label className="form-label">Full Name</label>
                 <input className="form-input" type="text" required placeholder="Your majestic name" />
               </div>
               <div className="form-group">
                 <label className="form-label">Phone Number</label>
                 <input className="form-input" type="tel" required placeholder="+91 xxxxx xxxxx" />
               </div>
               <div className="form-group">
                 <label className="form-label">Desired Service</label>
                 <select className="form-input" required defaultValue="" style={{ appearance: 'none', background: 'rgba(255,255,255,0.05) url("data:image/svg+xml;utf8,<svg fill=%27%23C9A84C%27 height=%2724%27 viewBox=%270 0 24 24%27 width=%2724%27 xmlns=%27http://www.w3.org/2000/svg%27><path d=%27M7 10l5 5 5-5z%27/><path d=%27M0 0h24v24H0z%27 fill=%27none%27/></svg>") no-repeat right 10px center' }}>
                   <option value="" disabled>Select a service</option>
                   <option style={{ color: '#000' }}>Hair Color / Balayage</option>
                   <option style={{ color: '#000' }}>Keratin / Smoothing</option>
                   <option style={{ color: '#000' }}>Bridal Styling</option>
                   <option style={{ color: '#000' }}>Nail Extensions</option>
                   <option style={{ color: '#000' }}>Haircut & Spa</option>
                 </select>
               </div>
               <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Confirm Request</button>
            </form>
          </div>
          
          <div className={styles.cardFaceBack}>
            <div className={styles.successContent}>
              <span className={styles.successIcon}>✓</span>
              <h2>Request Received</h2>
              <p>Our concierge will contact you shortly with your confirmation.</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
