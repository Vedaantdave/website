"use client";

import { useEffect, useState } from "react";
import styles from "./Particles.module.css";

export default function Particles() {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const particleCount = 40;
    const newParticles = [];
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        size: Math.random() * 4 + 2,
        left: Math.random() * 100,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 10,
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className={styles.container}>
      {particles.map((p) => (
        <div
          key={p.id}
          className={styles.particle}
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}vw`,
            animation: `${styles.floatUp} ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  );
}
