import Script from 'next/script'

export default function Home() {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    if (!email) return alert('Enter email');

    let token = null;
    try {
      if (window.grecaptcha && siteKey) {
        token = await window.grecaptcha.execute(siteKey, { action: 'submit' });
      }
    } catch (e) { console.warn('reCAPTCHA failed', e) }

    const res = await fetch('/api/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, token })
    });
    const data = await res.json();
    alert(data.message);

    if (window.plausible) window.plausible('Lead Signup', { props: { email_domain: email.split('@')[1] || '' } });
    e.target.reset();
  };

  const startCheckout = async () => {
    try {
      const res = await fetch('/api/checkout/session', { method: 'POST' });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert(data.message || 'Checkout error');
    } catch (e) { alert('Checkout error'); }
  };

  return (
    <main className="container">
      {siteKey && (
        <Script src={`https://www.google.com/recaptcha/api.js?render=${siteKey}`} strategy="afterInteractive" />
      )}
      <header className="header">
        <img src="/logo.svg" alt="GratuLink" height="36"/>
        <nav className="nav">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="/admin">Admin</a>
        </nav>
      </header>
      <section className="hero">
        <div>
          <h1>Cashless Tips. Instant Gratitude.</h1>
          <p>QR codes + multiple payment options = happier staff, smoother operations, and more tips.</p>
          <div className="cta-row">
            <button className="btn btn-primary" onClick={startCheckout}>Start Free Trial</button>
            <button className="btn btn-secondary">See Demo</button>
          </div>
          <form className="form-row" onSubmit={handleSubmit}>
            <input type="email" name="email" placeholder="Enter work email" />
            <button className="btn btn-primary">Get Invite</button>
          </form>
          <small className="muted">Protected by reCAPTCHA • 30‑day free trial</small>
        </div>
      </section>

      <section id="pricing" className="section">
        <h2>Pricing</h2>
        <div className="pricing">
          <div className="card">
            <h3>GratuLink Base</h3>
            <div className="price">$9.99</div>
            <p>/month per location</p>
            <button className="btn btn-primary" onClick={startCheckout}>Start</button>
          </div>
          <div className="card">
            <h3>Employee Add-on</h3>
            <div className="price">$2.99</div>
            <p>/month per employee</p>
            <p><small>Addon billed inside app</small></p>
          </div>
        </div>
      </section>
    </main>
  )
}
