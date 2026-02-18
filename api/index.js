const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const messageRoutes = require("./routes/messageRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const connectDB = require("./db/connection");
const morgan =  require("morgan");
const sau37model = require('./models/Sau37Model.js');
// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({origin:"*", methods:["POST", "GET"], credentials:true}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
// Connect to MongoDB
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("KisanBazar API is running");
});
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/categories", categoryRoutes);


app.post('/saurabh/orderplace',async (req,res) =>{
   const {byerid, category, isOrganic, name, price , quantity} = req.body;

   if(!byerid){
    return res.status(422).json({message:"user are not valid", success:false})
   }
   
   try {
    console.log(req.body);
      const savedata =new sau37model(req.body);
      await savedata.save();
         return res.status(422).json({message:"Product are add ", success:true})
   } catch (error) {
       return res.status(422).json({message:"internal server error", success:false})
   }

})
// Start server

app.get("/seepage", async (req,res) =>{
    const token = req.headers.authorization.split(" ")[1];
    try {
        const datafind = await sau37model.find({byerid:token});
          return res.status(202).json({message:"Product found", success:true, data:datafind})
    } catch (error) {
           return res.status(422).json({message:"internal server error", success:false})
    }
})


app.listen(process.env.PORT , () => {
  console.log(`Server running on port ${PORT}`);
});
