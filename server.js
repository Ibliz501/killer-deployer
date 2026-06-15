const express=require('express');
const app=express();
app.use(express.json({limit:'10mb'}));
app.use(express.static('.'));

app.post('/deploy', async (req,res)=>{
  // Simpan token di environment variable:
  // VERCEL_TOKEN=xxxx
  res.json({
    status:'template',
    message:'Tambahkan logika deploy di backend. Jangan simpan token di frontend.'
  });
});

app.listen(3000,()=>console.log('http://localhost:3000'));
