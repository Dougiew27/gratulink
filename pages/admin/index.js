export async function getServerSideProps(){ return { props: {} } }

export default function Admin(){ 
  const downloadCSV = () => { window.location.href = '/api/admin/export' }
  const loadLeads = async () => {
    const res = await fetch('/api/admin/leads'); 
    const data = await res.json(); 
    const pre = document.getElementById('leads'); 
    pre.textContent = JSON.stringify(data.rows || data, null, 2);
  }
  return (
    <main className="container">
      <h1>Admin — Leads</h1>
      <p>This area is protected by HTTP Basic Auth.</p>
      <div className="cta-row">
        <button className="btn btn-primary" onClick={loadLeads}>Load Leads</button>
        <button className="btn btn-secondary" onClick={downloadCSV}>Export CSV</button>
      </div>
      <pre id="leads" className="card" style={{marginTop:'16px', padding:'12px', whiteSpace:'pre-wrap'}}>(click Load Leads)</pre>
    </main>
  )
}
