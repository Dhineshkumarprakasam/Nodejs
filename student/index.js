const express = require("express");
const app = express();
const path = require("path");

const studentRoute = require("./routes/student");
const db = require(path.join(__dirname,"./db/connection"));
db();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/",studentRoute);


app.listen(8000,()=>{
    console.log("server running on http://localhost:8000");
});
