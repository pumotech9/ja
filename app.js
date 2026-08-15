var express=require('express');
var app=express();
var port=3000;
app.use(express.json());
app.get('/users',(req,res)=>{
    res.json({name:'John',age:30});
});
app.post('/users',(req,res)=>{
    const user=req.body;
    res.json({message:'User created',user:user});
});
app.put('/users/:id',(req,res)=>{
    const userId=req.params.id;
    const updatedUser=req.body;
    res.json({message:`User with id ${userId} updated`,user:updatedUser});
});
app.delete('/users/:id',(req,res)=>{
    const userId=req.params.id;
    res.json({message:`User with id ${userId} deleted`});
});
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});