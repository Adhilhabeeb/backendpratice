let express=require("express")
let app=express()
let morgan=require("morgan")
let connection=require("./config/db")
let usermodel=require("./models/user")
let bycrypt=require("bcrypt")
let jwt = require("jsonwebtoken")
  let userrrouytes=require("./routes/user.routes")
const { body,validationResult, matchedData, query } = require("express-validator")
var cookieParser = require("cookie-parser")


app.use(cookieParser())
////////////////////////////////////////////////////////////////////////////////////////
app.use(morgan("dev")) //  used t get the server respoinse time getting 

app.use(express.json()) //  convert  application/json in to js objt  
app.use(express.urlencoded({extended:true}))     //used ti convert     the contenttype application/x-www-form-urlencoded  to  js objevct 



let array =[]
////////////////////////////////////////////////////////////////////////////////////////


let i=0
app.set('view engine', 'ejs');

// app.use("/",(req,res,next)=>{
// console.log("called 1")

// next()
// })
app.get("/",(req,res)=>{
// / Cookies that have not been signed
  console.log('Cookies: ', req.cookies)

  // Cookies that have been signed
  console.log('Signed Cookies: ', req.signedCookies)
  // Render the 'index.ejs' view and pass the userData objec
  res.render('index');

})
app.get('/hello', query('person').notEmpty(), (req, res) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    const data = matchedData(req);
    return res.status(200).send(`Hello, ${data.person}!`);
  }

  res.status(400).send({ errors: result.array() });
});



 let validationresultarray=[
  body("email").isEmail().withMessage("is emial error ")
 ]
app.post("/register", validationresultarray,async (req,res)=>{

 let error=validationResult(req)

//  if (error.isEmpty()) {
//   let matchedat=matchedData(req)

//    console.log(matchedat,":is match ed data " )
  
//  }




if(!error.isEmpty()){
res.status(400).json({
  error:true,
  message:"the Error occured on the baceknd "
})
}
  console.log( error  ,"is error  ")
  i++
    console.log(i,"is i")

    let password=  await bycrypt.hash(req.body.password,10)
array.push({email:req.body.email,password,name:req.body.name})

console.log(array,"is array")
//     console.log(req.body,"is bodddyyyy")
// let  { email, password, name }=req.body
//      let  user = new usermodel({
//   name,email,password

// });

// await user.save();


  // Render the 'index.ejs' view and pass the userData objec
res.send(`register4d sucess full`)


})




app.post("/login", async (req,res)=>{
const { email, password } = req.body;
let userdfromarray=array.find((el)=>el.email==email)
console.log(userdfromarray,"is userrr frommm")

  if (!userdfromarray) return res.status(400).send("User not found");

  const isMatch = await bycrypt.compare(password, userdfromarray.password);

  if (!isMatch) return res.status(400).send("Wrong password");

 const token = jwt.sign(
    { id: userdfromarray.name },
    "secretkey",
    { expiresIn: "1h" }
  );
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict"
  });
res.json(token)
})


app.get("/profile", (req, res) => {

  const token = req.cookies.token;
console.log(token,"is tokennnn")
  const decoded = jwt.verify(token, "secretkey");
console.log(decoded,"is decodeedd")
  res.send("User ID: " + decoded.id);
});
app.post("/sub",(req,res)=>{
    
  // Render the 'index.ejs' view and pass the userData object
  console.log(req.body,"is que]y")
res.send("hl;oo")
})
app.use("/admin",userrrouytes)


app.listen(3000,()=>{
    console.log("connected succesfully")
})