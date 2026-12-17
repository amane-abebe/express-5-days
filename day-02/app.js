const express = require("express");

const app = express();

//1.Built-in middleware
app.use(express.json());

//2.General middleware (runs for every request)
app.use((req,res,next)=>{
              console.log("A request arrived!");
              console.log("Method:" , req.method);
              console.log("URL:",req.url);

              next();
});

//3.Custom authentication middleware
const checkAccess = (req,res , next) =>{
              const authorized = true;

              if (!authorized){
                            return res.status(403).json({
                                          message:"Access denied"
                            });
              }
              console.log("Access granted");
              next();
} ;
//4.Public route (no authentication)
app.get("/",(req,res)=>{
              
              res.send("Welcome to express Day 2!");
})
//5.Protected route (authentication middleware required)
app.get("/profile",checkAccess, (req,res)=>{
              
              res.json({
                            message:"Welcome to your profile!",
                            user:"Abebe"
              });
});

//6.POST route (receives JSON data)
app.post("/products",checkAccess,(req,res)=>{
              const product = req.body;

              res.status(201).json({
                            message:"Product created successfully",
                            data:product
              });
});

//7.Start server
app.listen(3000,()=>{
              console.log("Server running on port 3000");
});

