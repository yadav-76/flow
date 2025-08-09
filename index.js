import express, { urlencoded } from "express";
import { dirname } from "path";
import expressEjsLayouts from "express-ejs-layouts";



import session from "express-session";


export const app = express();

app.use(urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static('public'))
app.use("/css",express.static(dirname + "public/css"))
app.use(express.static("./public"));
app.set("view engine","ejs")
app.use(expressEjsLayouts)
app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
    }))



app.get("/",(req,res)=>{
    res.render("main");
});

