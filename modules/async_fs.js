const fs = require("fs");

//Async
//write file
fs.writeFile("test1.txt","Hello Dhinesh",(err)=>{
    if(err){
        console.log("error");
    };
    console.log("Finisheḍ writing");
});


fs.readFile("test1.txt",{encoding:"utf-8"},(err,data)=>{
    if(err){
        console.log(err.message);
        return;
    }
    console.log("Read : ",data);
});