let express=require("express")
let app=express()
let morgan=require("morgan")
let connection=require("./config/db")
let usermodel=require("./models/user")


  let userrrouytes=require("./routes/user.routes")

////////////////////////////////////////////////////////////////////////////////////////
app.use(morgan("dev")) //  used t get the server respoinse time getting 

app.use(express.json()) //  convert  application/json in to js objt  
app.use(express.urlencoded({extended:true}))     //used ti convert     the contenttype application/x-www-form-urlencoded  to  js objevct 




////////////////////////////////////////////////////////////////////////////////////////


let i=0
app.set('view engine', 'ejs');

// app.use("/",(req,res,next)=>{
// console.log("called 1")

// next()
// })
app.get("/",(req,res)=>{
    
  // Render the 'index.ejs' view and pass the userData objec
  res.render('index');

})
app.post("/register", async (req,res)=>{
  i++
    console.log(i,"is i")
let  { email, password, name }=req.body
     let  user = new usermodel({
  name,email,password

});

await user.save();


  // Render the 'index.ejs' view and pass the userData objec
res.send(`${user}`)

})


app.post("/sub",(req,res)=>{
    
  // Render the 'index.ejs' view and pass the userData object
  console.log(req.body,"is que]y")
res.send("hl;oo")
})
app.use("/admin",userrrouytes)


app.listen(3000,()=>{
    console.log("connected succesfully")
})