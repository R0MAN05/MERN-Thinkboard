//const express = require("express");  This is the same as import express from "express";. if you have "type":"commonjs" in package.json then use this.
import express from "express"; //use this when you have "type":"module" in package.json file.
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "../config/db.js"
import rateLimiter from "../middleware/rateLimiter.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//middleware. should be before routes.
app.use(cors({    //by default it allows every requests from every single URLs
  origin: "http://localhost:5173",  //but by adding origin it only allows the requests form this set of array or a single string.
}));
app.use(express.json());  //this middleware will parse JSON bodies, allowing the access to req.body
app.use(rateLimiter);


// our simple custom middleware.
// app.use( (req,res,next) => {
//   console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//   next();
// } );

//for the app to use the routes ( preset("/api/notes") + the ones in notesRoutes).
app.use("/api/notes", notesRoutes);

connectDB().then( () => {    //first connect the DB then run the app.
  app.listen(5001, () => {
    console.log("Server started on PORT: PORT");
  });
})


 