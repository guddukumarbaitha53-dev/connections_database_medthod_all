const express=require('express');
const app=express();
const db=require('./db');
const { error } = require('console');
const port=3000;
app.use(express.json());
///____GET API to fetch all teachers----------->
app.get('/teacher',(req,res)=>{
const sql="SELECT * FROM teachers";
db.query(sql,(error,result)=>{
    if(error){
        console.log("error",+error);
    }
    else{
        res.status(201).json({
       message: "teachers fetched  successfully",
        teachers:result
        });
    }
});
});

// POST API to add a new teacher.
app.post('/addTeacher/:id',(req,res)=>{
const {name,email,address}= req.body;
if(!name||!email||!address){
    return res.status(400).json({


        message:"please provide name,email and address"
    });
}
const sql= "insert into teachers(name,email,address)values(?,?,?)";
db.query(sql,[name,email,address],(error,result)=>{
    if(error){
        console.log("error",+error);
    }
    else{
        res.status(201).json({
       message: "new teacher added successfully"
        
        });
    }
});
});

// DELETE API to delete a teacher's by ID------------->
app.delete('/teachers_delete/:id',(req,res)=>{
    const id=parseInt(req.params.id);
const sql="delete FROM teachers where id =? ";
db.query(sql,[id],(error,result)=>{
    if(error){
        console.log("error",+error);
    }
    else{
        res.status(201).json({
       message: "teacher deleted successfully",
        id:id
        });
    }
});
});

// ___PUT API to update a teacher's name,email,address by ID--------->
app.put('/teachers_update/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const { name,email,address}=req.body;
const sql="update teachers set name=?,email=?,address=? where id =? ";
db.query(sql,[ name,email,address,id],(error,result)=>{
    if(error){
        console.log("error",+error);
    }
    else{
        res.status(201).json({
       message: "new teacher added successfully",
        id:id,
        email:email,
        address:address
        });
    }
});
});

 //__ PATCH API to update a teacher's email by ID--------->
 app.patch("/teachers_id/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    const {email}=req.body;
    const sql="update teachers set email=? where id =? ";
    db.query(sql,[email,id],(error,result)=>{
        if(error){
            console.log("error",+error);
        }
        else{
            res.status(201).json({
                message:"teachers update is successfully",
                id:id,
                email:email
            });
        }
    });
 });
 
 //// __ Fetch data By Id------------------------> 
 app.get('/teachers_viwes/:id',(req,res)=>{
    const id=Number(req.params.id);
     const sql = "SELECT * FROM teachers WHERE id=?";
     db.query(sql,[id],(error,result)=>{
        if(error){
            console.log("error",+error);
        }
        else{
            res.status(200).json({
                message:"teachers viwes successfully",
                id:id
            });
        }
     });
 });

app.listen(port,()=>{
    console.log("server is running port_3000...");
});











