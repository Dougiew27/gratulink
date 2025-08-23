import { Pool } from 'pg';
let _pool;
export function getPool(){
  if(!_pool){
    const cs = process.env.DATABASE_URL; if(!cs){ console.warn('DATABASE_URL not set'); return null; }
    _pool = new Pool({ connectionString: cs, ssl: process.env.PGSSL==='true'?{rejectUnauthorized:false}:false });
  }
  return _pool;
}
