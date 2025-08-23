import { getPool } from '@/lib/db'

export default async function handler(req, res){
  if(req.method!=='POST') return res.status(405).json({message:'Method not allowed'})
  const { email, token } = req.body || {}
  if(!email || !email.includes('@')) return res.status(400).json({message:'Invalid email'})
  // reCAPTCHA verify
  const SECRET = process.env.RECAPTCHA_SECRET_KEY
  if(SECRET && token){
    try{
      const vr = await fetch('https://www.google.com/recaptcha/api/siteverify',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({secret:SECRET,response:token})});
      const out = await vr.json(); if(!out.success || (out.score!==undefined && out.score<0.5)) return res.status(400).json({message:'reCAPTCHA failed'})
    }catch(e){ return res.status(400).json({message:'reCAPTCHA error'}) }
  }
  // DB insert
  try{ const pool = getPool(); if(pool){ await pool.query('CREATE TABLE IF NOT EXISTS leads (id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, source_ip TEXT, user_agent TEXT, created_at TIMESTAMPTZ DEFAULT now())'); await pool.query('INSERT INTO leads(email, source_ip, user_agent) VALUES ($1,$2,$3) ON CONFLICT (email) DO NOTHING',[email, req.headers['x-forwarded-for']||req.socket?.remoteAddress||null, req.headers['user-agent']||null]); } }catch(e){ console.error('DB error', e) }
  // Mailchimp
  try{ const MC=process.env.MAILCHIMP_API_KEY, L=process.env.MAILCHIMP_LIST_ID, P=process.env.MAILCHIMP_SERVER_PREFIX; if(MC&&L&&P){ await fetch(`https://${P}.api.mailchimp.com/3.0/lists/${L}/members`,{method:'POST',headers:{Authorization:`apikey ${MC}`,'Content-Type':'application/json'},body:JSON.stringify({email_address:email,status:'subscribed'})}); } }catch(e){ console.error('Mailchimp error', e) }
  // SendGrid
  try{ const SG=process.env.SENDGRID_API_KEY, FROM=process.env.FROM_EMAIL||'welcome@gratulink.com'; if(SG){ await fetch('https://api.sendgrid.com/v3/mail/send',{method:'POST',headers:{Authorization:`Bearer ${SG}`,'Content-Type':'application/json'},body:JSON.stringify({personalizations:[{to:[{email}]}],from:{email:FROM,name:'GratuLink'},subject:'Welcome to GratuLink 🎉',content:[{type:'text/html',value:'<h1>Welcome!</h1><p>Thanks for joining GratuLink.</p>'}]})}); } }catch(e){ console.error('SendGrid error', e) }
  return res.status(201).json({message:`Success! ${email} captured.`})
}
