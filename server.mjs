import express from 'express';
import morgan from 'morgan';



// Basic Server created
const PORT = 3000;
const app =express();


// register ejs engine
app.set('view engine', 'ejs');  

//  middleware
app.use(morgan('tiny'));



// routes
// home
app.get("/",(req,res)=>{
    res.render('index',{title:'Home'});

});


// About
app.get("/",(req,res)=>{
    res.render('about',{title:'About'});
    
});





// server listener
 app.listen(PORT,()=>{
    console.log (`servring running on PORT:${PORT}`);

 });




