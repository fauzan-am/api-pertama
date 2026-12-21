const express=require("express");
const path=require("path");
const app=express()
const todosRouter=require("./routes/todos");
const authRouter= require("./routes/auth");
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.get("/", function(req, res){res.send("halo dari api pertama"); });
app.use("/todos", todosRouter);
app.use("/auth", authRouter);
const PORT = process.env.PORT || 3000;
app.listen(PORT, function(){console.log("server nyala!"+ PORT); });

