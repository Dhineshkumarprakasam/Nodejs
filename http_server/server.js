const http = require("http");
const fs = require("fs");

http.createServer((req,res)=>{

    console.log(req.url);
    if(req.url=="/"){
        res.writeHead(200,{"content-type":"text/html"});
        res.write("<h1>Hello Dhinesh</h1>");
        res.end();
    }
    else if(req.url=="/video"){
        const readStream = fs.createReadStream("C:\\Users\\Dhineshkumar\\Videos\\sample.mp4")
        res.writeHead(200,{"content-type":"video/mp4"});
        readStream.pipe(res);
    }
    else{
        res.writeHead(404,{"content-type":"text/plain"});
        res.write("Page not found");
        res.end();
    }
    
}).listen(3000,()=>{
    console.log("Server listening http://localhost:3000");
});