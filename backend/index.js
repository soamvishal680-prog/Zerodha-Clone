const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {UserModel} = require("./model/UserModel");
const JWT_SECRET = "zerodha_secret_key_123";


const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const {HoldingsModel} = require("./model/HoldingsModel");
const { assert } = require("console");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel} = require("./model/OrdersModel")
const bodyParser = require("body-parser");
const cors = require("cors");

const PORT = process.env.PORT || 3002;
const dburl = process.env.MONGO_URL || 3002;
const app = express(); 

app.use(cors());
app.use(bodyParser.json());

main().then( () => {
    console.log("connect to db");
}).catch(err => {
    console.log(err);
});
 
async function main(){
    await mongoose.connect(dburl);
};

 
// app.get("/addHoldings", async(req, res) => {
//     let tempHoldings = [
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
// ]
// tempHoldings.forEach((item) => {
//   let newHolding = new HoldingsModel({
//        name: item.name,
//        qty:  item.qty,
//        avg: item.avg,
//        price: item.price,
//        net: item.net,
//        day:item.day,
//   });
//   newHolding.save();
// });
// res.send("Done");
// })


// app.get("/addPositions", async(req, res) => {
//     let tempPositions = [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ]
// tempPositions.forEach((item) => {
//   let newPositions = new  PositionsModel({
//        product:item.product,
//        name: item.name,
//        qty:  item.qty,
//        avg: item.avg,
//        price: item.price, 
//        net: item.net,
//        day:item.day,
//        isLoss:item.isLoss
//   });
//   newPositions.save();
// });
// res.send("Done");
// });

app.get("/allHoldings", async(req,res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
      
});
app.get("/allPositions", async(req,res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
      
});

app.post("/newOrder", async(req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty:  req.body.qty,
    price:  req.body.price,
    mode:  req.body.mode
  });

  newOrder.save();

  res.send("Order Saved!");
});

// SIGN UP ROUTE
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserModel({
      name,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      message: "Signup successful!",
      token,
    });
  } catch (err) {
    console.log("server error", err)
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// LOGIN ROUTE
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email not registered" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful!",
      token,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
app.listen(3002 , () => {
   console.log("App Started");
 
});
