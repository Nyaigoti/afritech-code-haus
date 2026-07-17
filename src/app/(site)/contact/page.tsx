import { Button } from '@/components/Button/Button';

export const metadata = {
  title: 'Contact Us | Afritech Code Haus',
  description: 'Get in touch with Afritech Code Haus for engineering solutions, program enrollment, and partnerships.',
};

export default function Contact({ searchParams }: { searchParams: { inquiry?: string } }) {
  // Map inquiry query params to select options
  const inquiryMapping: Record<string, string> = {
    'tech': 'Technology Solutions',
    'school': 'School Participation',
    'summit-participant': 'Summit Participation',
    'summit-sponsor': 'Sponsorship',
    'csr-partner': 'Partnerships',
  };
  
  const defaultInquiry = searchParams.inquiry ? inquiryMapping[searchParams.inquiry] || 'General Inquiry' : 'General Inquiry';

  return (
    <>
      <header className="section" style={{ minHeight: '40vh', display: 'flex', alignItems: 'center', textAlign: 'center', background: 'radial-gradient(circle at center, rgba(255, 107, 0, 0.05) 0%, transparent 70%)' }}>
        <div className="container">
          <h1>Contact <span className="text-gradient">Us</span></h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-muted)', fontSize: '1.25rem' }}>
            Whether you need a custom engineering solution, want to sponsor a young innovator, or partner with us, we'd love to hear from you.
          </p>
        </div>
      </header>

      <section className="section" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '4rem' }}>
            
            <div>
              <h2 style={{ marginBottom: '2rem' }}>Send an Inquiry</h2>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '100%' }}>
                  <label htmlFor="inquiryType" style={{ color: 'var(--color-text-muted)' }}>Inquiry Type</label>
                  <select id="inquiryType" defaultValue={defaultInquiry} style={{ padding: '1rem', borderRadius: '8px', background: 'var(--color-background)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', width: '100%', maxWidth: '100%', boxSizing: 'border-box', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', appearance: 'none' }}>
                    <option value="Technology Solutions">Technology Solutions</option>
                    <option value="School Participation">School Participation</option>
                    <option value="Summit Participation">Summit Participation</option>
                    <option value="Sponsorship">Sponsorship</option>
                    <option value="Partnerships">Partnerships</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="name" style={{ color: 'var(--color-text-muted)' }}>Name</label>
                  <input type="text" id="name" placeholder="Your name" style={{ padding: '1rem', borderRadius: '8px', background: 'var(--color-background)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', width: '100%', maxWidth: '100%', boxSizing: 'border-box' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="email" style={{ color: 'var(--color-text-muted)' }}>Email Address</label>
                  <input type="email" id="email" placeholder="you@example.com" style={{ padding: '1rem', borderRadius: '8px', background: 'var(--color-background)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', width: '100%', maxWidth: '100%', boxSizing: 'border-box' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="message" style={{ color: 'var(--color-text-muted)' }}>Message</label>
                  <textarea id="message" rows={5} placeholder="How can we help?" style={{ padding: '1rem', borderRadius: '8px', background: 'var(--color-background)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}></textarea>
                </div>

                <button type="button" style={{ padding: '1rem', borderRadius: '8px', background: 'var(--color-primary)', color: 'white', fontWeight: 'bold', border: 'none', cursor: 'pointer', marginTop: '1rem' }}>Send Message</button>
              </form>
            </div>

            <div>
              <h2 style={{ marginBottom: '2rem' }}>Contact Information</h2>
              
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Email</h4>
                <p>info@afritechcode.haus</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Phone</h4>
                <p>+254 700 000 000</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Physical Address</h4>
                <p>Afritech Innovation Hub,<br />Nairobi, Kenya</p>
              </div>


            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}
