const {Router} = require('express');
const userRouter = Router();

userRouter.get('/add',(req,res)=>{
   const a = parseInt(req.query.a);
   const b = parseInt(req.query.b);
   const sum = a+b;
   res.json({
    result:sum
   });
});


userRouter.post('/multiply',(req,res)=>{
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    const product = a*b;
    res.json({
     result:product
    });
 });

userRouter.delete('/subtract',(req,res)=>{
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    const difference = a-b;
    res.json({
     result:difference
    });
 });

module.exports = userRouter;
