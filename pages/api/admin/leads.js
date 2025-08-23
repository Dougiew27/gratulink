import { getPool } from '@/lib/db'
export default async function handler(req,res){ try{ const pool=getPool(); if(!pool) return res.status(200).json([]); const r=await pool.query('SELECT id,email,created_at FROM leads ORDER BY created_at DESC LIMIT 1000'); return res.status(200).json({ rows: r.rows }); }catch(e){ console.error(e); return res.status(500).json({message:'DB error'}) } }
