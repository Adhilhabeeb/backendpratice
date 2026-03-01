let mongoose=require("mongoose")


  let connectoion =mongoose.connect(
  "mongodb+srv://adhilhabeeb960571_db_user:YOUR_PASSWORD@cluster0.7xm9lju.mongodb.net/men?retryWrites=true&w=majority&family=4"
)
.then(() => console.log('MongoDB connected ✅'))
.catch(err => console.log('MongoDB connection error ❌', err));


module.exports=connectoion