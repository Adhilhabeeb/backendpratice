let mongoose=require("mongoose")


  let connectoion =mongoose.connect("mongodb+srv://adhilhabeeb960571_db_user:MSsDrcNoFql6dla8@cluster0.7xm9lju.mongodb.net/men", {
    // useNewUrlParser: true,
    // useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected ✅'))
.catch(err => console.log('MongoDB connection error ❌', err));


module.exports=connectoion