const express = require("express")
const mongoose = require ('mongoose')
const cors = require('cors')
const EmployeeModel = require("./models/employee.model")

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://127.0.0.1:27017/employee");

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  EmployeeModel.findOne({ email: email })
    .then(user => {
      if (user) {
        if (user.password === password) {
          res.json("success");
        } else {
          res.json("The password is incorrect");
        }
      } else {
        res.json("No record existed");
      }
    })
    .catch(err => {
      console.error("Login error:", err);
      res.status(500).json({ error: "Internal Server Error" });
    });
});




// app.post('/register',(req,res)=>{
//    EmployeeModel.create(req.body)
//    .then(employees => res.json(employees))
//    .catch(err=> res.json(err)) 
// })

app.post("/register", (req, res) => {
  console.log("✅ /register endpoint hit");

  console.log("👉 Request body:", req.body); // log data sent

  EmployeeModel.create(req.body)
    .then(employee => {
      console.log("✅ Employee created:", employee); // log success
      res.json(employee);
    })
    .catch(err => {
      console.error("❌ Error creating employee:", err); // log error
      res.status(500).json({ error: "Database error", details: err });
    });
});


app.listen(3001,()=> {
    console.log("server is running")
})