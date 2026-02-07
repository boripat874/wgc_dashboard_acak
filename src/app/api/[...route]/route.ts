import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import { getPool } from '@/lib/db';
// import knexConfig from '@/lib/db';
// import knex from 'knex';

// const db = knex(knexConfig.development);


import { 
  alkalirecieved, 
  alkalimixed, 
  alkaliconsumed, 
  reportall,
  reportnaohrecieved
}  from '@/controller/alkaline.js';

import { 
  acidrecieved, 
  acidmixed, 
  acidconsumed,
  reporthcirecieved 
}  from '@/controller/acid.js';
// import { a } from 'framer-motion/dist/types.d-DsEeKk6G';

// export const runtime = 'edge'

const app = new Hono().basePath('/api')

// app.get('/hello', (c) => {

//   return c.json({
//     message: 'Hello, Smart Automation Thailand!'
//   })

// })

// app.get('/users', async (c) => {
//   const pool = await getPool();
//   const result = await pool.request().query('SELECT * FROM Users');
//   return c.json(result.recordset);
// });

// realtime
app.get('/wgcacak', async (c) => {
  const pool = await getPool();
  const result = await pool.request().query('SELECT TOP (1) * FROM realtime');
  // const result = await db.select('*').from('realtime');
  return c.json(result.recordset[0]);
});

// app.get('/metrics', async (c) => {
//   const pool = await getPool();
//   const result = await pool.request().query('SELECT COUNT(*) AS total FROM Orders');
//   return c.json(result.recordset[0]);
// });

// app.get('/tank1', )
app.get ('/reportall', reportall);
app.get ('/reportnaohrecieved', reportnaohrecieved);

app.get('/alkalirecieved', alkalirecieved);
app.get('/alkalimixed', alkalimixed);
app.get('/alkaliconsumed', alkaliconsumed);


app.get('/reporthcirecieved', reporthcirecieved);

app.get('/acidrecieved', acidrecieved);
app.get('/acidmixed', acidmixed);
app.get('/acidconsumed', acidconsumed);


// app.get('/alkalirecieved', async (c) => {

//   return c.json({
//     message: 'Hello, Smart Automation Thailand!'
//   });
// });

//   const pool = await getPool();
//   const result = await pool.request()
//   .query('SELECT * FROM alkalirecieved');
//   return c.json(result.recordset);

// });


export const GET = handle(app)
