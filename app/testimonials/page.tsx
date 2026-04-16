import TiltCard from "@/components/TiltCard";

export default function Testimonials() {
  const reviews = [
    { name: "Aisha S.", review: "Absolutely phenomenal! The keratin treatment left my hair silky smooth for months.", rating: 5 },
    { name: "Priya M.", review: "Best bridal styling in Mumbai. The team made me feel like an absolute queen on my special day.", rating: 5 },
    { name: "Rohan D.", review: "High-end luxury with master barbers. Crisp fades and excellent ambiance.", rating: 4 },
  ];

  return (
    <div className="container page-container">
      <h1 className="section-title">Client <em>Experiences</em></h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        {reviews.map((r, i) => (
          <TiltCard key={i}>
             <p style={{ color: 'var(--gold)', fontSize: '1.2rem', marginBottom: '1rem', transform: 'translateZ(25px)', display: 'inline-block' }}>{"★".repeat(r.rating)}</p>
             <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.6', transform: 'translateZ(20px)' }}>"{r.review}"</p>
             <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-cream)', transform: 'translateZ(30px)' }}>— {r.name}</h4>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
