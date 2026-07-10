export const metadata = {
  title: 'News & Updates | Afritech Code Haus',
  description: 'Stay updated with the latest news, announcements, and events from Afritech Code Haus and our ecosystem.',
};

export default function News() {
  return (
    <>
      <header className="section" style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', textAlign: 'center', background: 'radial-gradient(circle at center, rgba(0, 229, 255, 0.05) 0%, transparent 70%)' }}>
        <div className="container">
          <h1>News & <span className="text-gradient">Updates</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.25rem' }}>
            The latest announcements, stories, and insights from across our engineering and youth empowerment ecosystem.
          </p>
        </div>
      </header>

      <section className="section" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center" style={{ padding: '4rem 0' }}>
            <h2>Coming Soon</h2>
            <p>Our news feed is currently being updated. Check back soon for the latest articles and event recaps.</p>
          </div>
        </div>
      </section>
    </>
  );
}
