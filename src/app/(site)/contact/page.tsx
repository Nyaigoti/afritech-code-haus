import { ContactForm } from '@/components/ContactForm/ContactForm';

export const metadata = {
  title: 'Contact Us | Afritech Code Haus',
  description: 'Get in touch with Afritech Code Haus for engineering solutions, program enrollment, and partnerships.',
};

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ inquiry?: string }> | { inquiry?: string };
}) {
  const resolvedParams = await searchParams;
  const inquiry = resolvedParams?.inquiry;

  // Map inquiry query params to select options
  const inquiryMapping: Record<string, string> = {
    tech: 'Technology Solutions',
    school: 'School Participation',
    'summit-participant': 'Summit Participation',
    'summit-sponsor': 'Sponsorship',
    'csr-partner': 'Partnerships',
  };

  const defaultInquiry = inquiry ? inquiryMapping[inquiry] || 'General Inquiry' : 'General Inquiry';

  return (
    <>
      <header
        className="section"
        style={{
          minHeight: '35vh',
          display: 'flex',
          alignItems: 'center',
          textAlign: 'center',
          background:
            'radial-gradient(circle at center, rgba(255, 107, 0, 0.08) 0%, transparent 70%)',
        }}
      >
        <div className="container">
          <h1>
            Contact <span className="text-gradient">Us</span>
          </h1>
          <p
            style={{
              maxWidth: '700px',
              margin: '0 auto',
              color: 'var(--color-text-muted)',
              fontSize: '1.25rem',
            }}
          >
            Whether you need a custom engineering solution, want to sponsor a young innovator, or
            partner with us, we&apos;d love to hear from you.
          </p>
        </div>
      </header>

      <section className="section" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '4rem',
            }}
          >
            <div>
              <h2 style={{ marginBottom: '2rem' }}>Send an Inquiry</h2>
              <ContactForm defaultInquiry={defaultInquiry} />
            </div>

            <div>
              <h2 style={{ marginBottom: '2rem' }}>Contact Information</h2>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Email</h4>
                <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>info@afritechcode.haus</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Phone</h4>
                <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>+254 700 000 000</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                  Physical Address
                </h4>
                <p style={{ fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.6 }}>
                  Afritech Innovation Hub,
                  <br />
                  Nairobi, Kenya
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
