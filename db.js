const { error } = require('console');
const mysql=require('mysql2');
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"school"
});
db.connect((error)=>{
    if(error){
        console.log("database is failed");
    }
    else{
        console.log("database is successfully");
    }
});
module.exports=db;