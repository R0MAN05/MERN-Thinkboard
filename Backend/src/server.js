//const express = require("express");  This is the same as import express from "express";. if you have "type":"commonjs" in package.json then use this.
import express from "express"; //use this when you have "type":"module" in package.json file.
import cors from "cors";
import dotenv from "dotenv";
import path from "path"    //imported during deployment process.

import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "../config/db.js"
import rateLimiter from "../middleware/rateLimiter.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

//middleware. should be before routes.
if(process.env.NODE_ENV !== "production"){
  app.use(cors({    //by default it allows every requests from every single URLs
    origin: "http://localhost:5173",  //but by adding origin it only allows the requests form this set of array or a single string.
  }));
}

app.use(express.json());  //this middleware will parse JSON bodies, allowing the access to req.body
app.use(rateLimiter);


// our simple custom middleware.
// app.use( (req,res,next) => {
//   console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//   next();
// } );

//for the app to use the routes ( preset("/api/notes") + the ones in notesRoutes).
app.use("/api/notes", notesRoutes);


//this if statement is, run the {.....} command if we are in the production state in render.com
if(process.env.NODE_ENV === "production") { 
  app.use(express.static(path.join(__dirname, "../Frontend/dist")));    //basically means, serve our optimized react app (with dist) as a static assets.
  
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../Frontend", "dist", "index.html"));
  });
}

connectDB().then( () => {    //first connect the DB then run the app.
  app.listen(PORT, () => {
    console.log("Server started on PORT", PORT);
  });
})


 