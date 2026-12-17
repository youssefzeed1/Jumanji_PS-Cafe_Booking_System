export function LocationMap() {
  return (
    <section className="container pb-24">
      <div className="overflow-hidden rounded-lg border border-border">
        <iframe
          title="Jumanji PlayStation & Cafe location"
          src="https://www.google.com/maps?q=Cairo,Egypt&output=embed"
          width="100%"
          height="380"
          style={{ border: 0, filter: "grayscale(0.3) invert(0.92) contrast(0.85)" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
