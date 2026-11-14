const mongoose=require('mongoose')
require("node:dns/promises").setServers(["1.1.1.1","8.8.8.8"]);

const connectionString=process.env.DB_CONNECTION_STRING

mongoose.connect(connectionString).then(res=>{
    console.log("Database Connection Success...");
}).catch(err=>{
    console.log("Connection Failed...");
    console.log(err);
})