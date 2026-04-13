const mysql =require("mysql2");

const db =mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"4321",
    database:"authDB" 
});

db.connect((err)=>
{
    if(err){
        console.log("DB connection Failed",err);

    }
    else{
        console.log("My sql connected");

    }

});
module.exports=db;
