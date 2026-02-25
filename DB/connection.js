const mongoose=require('mongoose')
const connectionString=process.env.connectionString
mongoose.connect(connectionString).then(()=>{
        console.log("momgo db atlas connected with pfserver");
    }
).catch((err)=>{
    console.log("mongodb connecton failed",err);

})