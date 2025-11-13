// const express= require('express');
// const app=express();
// app.use(express.json());

// const users=[{id:1,name:"Raushan",address:"shilhouri"},
//     {id:2,name:"Aman",address:"anjani"},
//     {id:3,name:"Manjit ",address:"Amnour"}];

//     app.get('/users',(req,res)=>{
//         res.json({
//            message:"data fetch succesfully",
//            users:users
//         });
//     });
//     app.listen(3000,()=>{
//         console.log("server is runing on porty:3000");
//     });


// const express=require('express');
// const app=express();
// app.use(express.json());

// const orders=[{id:101,item:"laptop",amount:50000},
//     {id:102,item:"mobile",amount:"15000"}];

//     app.get('/orders',(req,res)=>{
//         res.json({
//             message:"data fetch succesfully",
//             orders:orders
//         });
//     });

//     app.listen(3000,()=>{
//         console.log("server is running porty localhost:3000" );
//     });


// const express = require('express');
// const app= express();
// app.use(express.json());

// const users =[{id:1,name:"Raman",email:"raman@gmail.com"}
//     ,{id:2,name:"Ajay",email:"ajay@gmail.com"}];

//     app.get('/users',(req,res)=>{
//         res.json({
//             message:"data fetch succesfully",users:users
//         });
//     });

//     app.listen(3000,()=>{
//         console.log("server is running porty localhost  3000/");
//     });


// const express=require('express');
// const app=express();
// app.use=express.json();


// const product=[{id:1,Name:"Mouse",Price:800}
//     ,{id:2,Name:"Keybord",Price:1200}];

//     app.get('/product',(req,res)=>{
//         res.json({
//             message:"data fetch succesfully",product:product
//         });
//     });

//     app.listen(3000,()=>{
//         console.log("server is running localhost porty 3000:/")
//     });


const express=require('express');
const app=express();
app.use=express.json();

const student=[{id:101,Name:"Ajay",marks:88}
    ,{id:102,Name:"Raman",marks:76}];

    app.get=('/student',(req,res)=>{
        res.json({
            message:"data fetch succesfully",student:student
        });
    });

    app.listen(3000,()=>{
        console.log("server is running localhost port 3000:/");

    });