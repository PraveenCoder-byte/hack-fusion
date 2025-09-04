const express = require("express");
const nodemailer = require("nodemailer");
const { request } = require("http");
const mongoose = require("mongoose");
const Request = require("./models/request.js");
const Admin = require("./models/admin.js");
const app = express();
const port = 8080;
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());

// database code

main()
  .then((res) => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

 async function main() {
   await mongoose.connect("mongodb://127.0.0.1:27017/problems");
 }

app.post("/redirect_requestService",(req,res)=>{
    let {service, name, email, address, priority} = req.body;
    let newReq = new Request({
        service : service,
        name : name,
        email : email,
        address : address,
        priority : priority
    });
    newReq
    .save()
    .then((res)=>{
        console.log("data saved to database",res);
    })
    .catch((err)=>{
        console.log(err);
    })

    const mailOptions = {
  from: '"FixMate" <peakyCoders@gmail.com>',
  to: "shivukittali44@gmail.com",
  subject: "New Service Request – Action Needed",
  text: `Dear Expertise, \nGreat to summon you that you have been assigned a new service request. 
Kindly contact the user within the indicated hours to confirm and schedule the service. Let us know once the appointment is set.\n\nDetails regarding the same are as follows \n Name : ${name} \n Service requested : ${service} \n Address : ${address}\nPriority : ${priority}`,
};


    transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }
  console.log("Email sent: " + info.response);
});



res.redirect("/");
});


app.post("/admin",(req,res)=>{
    let {email, password} = req.body;
    let newAdmin = new Admin({
        email : email,
        password : password
    });
    newAdmin
    .save()
    .then((res)=>{
        console.log("data saved to database",res);
    })
    .catch((err)=>{
        console.log(err);
    })
res.redirect("/sla");
});


// notification code

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com", 
  port: 587,
  secure: false,
  auth: {
    user: "mallikarjunjadi9@gmail.com",
    pass: "keqs fqmv snzc xtkc",
  },
});

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/redirect_service", (req, res) => {
  res.render("service.ejs");
});

app.get("/redirect_requestService", (req, res) => {
  res.render("request_service.ejs");
});

app.get("/service", (req, res) => {
  res.render("service.ejs");
});

app.get("/dashboard", (req, res) => {
  res.render("dashboard.ejs");
});

app.get("/about_us", (req, res) => {
  res.render("about_us.ejs");
});

app.get("/admin", (req, res) => {
  res.render("admin.ejs");
});

app.get("/sla", (req, res) => {
  res.render("sla.ejs");
});


/* to store data */

// const { MongoClient } = require('mongodb');
// const fs = require('fs');

// const uri = 'mongodb://localhost:27017/problems'; 
// const client = new MongoClient(uri);

// async function exportData() {
//   try {
//      await client.connect();

//     const db = client.db('problems'); 
//     const collection = db.collection('admins'); 

//     const data = await collection.find({}).toArray();

   
//     fs.writeFileSync('output.json', JSON.stringify(data, null, 2));

//     console.log('Data exported to output.json');
//   } catch (err) {
//     console.error('Export failed:', err);
//   } finally {
//     await client.close();
//   }
// }

// exportData();



app.listen(port, (req, res) => {
  console.log(`listening on port ${port}`);
});
