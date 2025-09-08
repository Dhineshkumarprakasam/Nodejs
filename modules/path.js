const path = require("path");

const filePath = "D:\\learn boot\\Nodejs\\fs.js";

//base name
console.log("Base name : ",path.basename(filePath));

//director name
console.log("Directory name : ",path.dirname(filePath));

//file extension
console.log("Extension : ",path.extname(filePath));

//text.txt full path
console.log("Full path : ",path.join(__dirname,"text.txt"));
