const os = require("os");

//platform
console.log("Platform : ",os.platform());

//architecture
console.log("Architecture : ",os.arch());

//total memory
console.log("Memory : ",Math.round(os.totalmem() / 1024 ** 3),"GB");

//free memory
console.log("Free Memory : ",Math.round(os.freemem() / 1024**3),"GB");

//home dir
console.log("Home dir : ",os.homedir());

//cpu cores
console.log("CPU cores : ",os.cpus().length);


//OS uptime
console.log("Uptime : ",Math.round(os.uptime()/60),"Mins");