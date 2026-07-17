import { client } from '@/sanity/lib/client';
import { getNewsQuery } from '@/sanity/lib/queries';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'News & Updates | Afritech Code Haus',
  description: 'Stay updated with the latest news, announcements, and events from Afritech Code Haus and our ecosystem.',
};

export const revalidate = 60; // Revalidate every 60s

export default async function News() {
  const newsItems = await client.fetch(getNewsQuery);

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
          {newsItems && newsItems.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
              {newsItems.map((news: any) => (
                <div key={news._id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  {news.imageUrl && (
                    <div style={{ height: '200px', position: 'relative', width: '100%' }}>
                      <Image src={news.imageUrl} alt={news.title} fill style={{ objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                      {news.publishedAt ? new Date(news.publishedAt).toLocaleDateString() : ''}
                    </div>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{news.title}</h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>
                      {news.excerpt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center" style={{ padding: '4rem 0' }}>
              <h2>Coming Soon</h2>
              <p>Our news feed is currently being updated. Check back soon for the latest articles and event recaps.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
