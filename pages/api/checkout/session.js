import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY||'')
export default async function handler(req,res){ if(req.method!=='POST') return res.status(405).json({message:'Method not allowed'})
  try{
    if(!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_PRICE_ID) return res.status(400).json({message:'Stripe env missing'})
    const session = await stripe.checkout.sessions.create({
      mode:'subscription',
      line_items:[{ price: process.env.STRIPE_PRICE_ID, quantity:1 }],
      allow_promotion_codes:true,
      success_url:`${process.env.NEXT_PUBLIC_BASE_URL||'http://localhost:3000'}/?checkout=success`,
      cancel_url:`${process.env.NEXT_PUBLIC_BASE_URL||'http://localhost:3000'}/?checkout=cancel`,
    })
    return res.status(200).json({ url: session.url })
  }catch(e){ console.error(e); return res.status(500).json({message:'Stripe error'}) }
}
