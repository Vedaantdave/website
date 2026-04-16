import styles from './about.module.css';

export default function About() {
  return (
    <div className="container page-container">
      <h1 className="section-title"><em>Billionhair</em> Philosophy</h1>
      
      <div className={styles.perspectiveScene}>
        <div className={styles.float3D}>
            <h2 style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontSize: '2.5rem' }} className={styles.text3D}>Redefining Beauty</h2>
            
            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }} className={styles.text3D}>
              At Billionhair Unisex Salon, we believe that luxury isn't just about the aesthetic—it's about the entire experience. Nestled in the heart of Xth Central Mall, our award-winning master stylists bring international styling techniques and bespoke artistry to every single client.
            </p>
            <p style={{ fontSize: '1.1rem' }} className={styles.text3D}>
              Our commitment to excellence using only premium brands ensures your transformations are not only breathtaking, but healthy and enduring. Join us, and discover your finest self.
            </p>
        </div>
      </div>
    </div>
  );
}
