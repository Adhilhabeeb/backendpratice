
let express=require("express")
const { query, validationResult } = require('express-validator');
let adminroutes=express.Router()



adminroutes.get("/",(req,res)=>{
console.log("call")
console.log(req.headers["user-agent"])
    res.send("adminn pahge ")
})


adminroutes.get('/hello', query('person').notEmpty().escape(), (req, res) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return res.send(`Hello, ${req.query.person}!`);
  }

  res.send({ errors: result.array()})
    
   });


module.exports=adminroutes