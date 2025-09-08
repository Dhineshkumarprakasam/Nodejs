const fs = require("fs");

//write file (Synchronous)
fs.writeFileSync("test.txt","Hello Dhinesh");
console.log("Finished writing");

//reading file (Synchronous)
const data = fs.readFileSync("test.txt",{encoding:"utf-8"});
console.log("Read : ",data);
