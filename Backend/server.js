import express from 'express';

const app = express();

app.get('/',(req, res)=>{
    res.send("this is the home page")
})

app.listen(5001, ()=>{
    console.log('yo server run into 5000 port');
})