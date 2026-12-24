const express = require("express");

const app = express();




//always put the app.listen at the end of the file
app.listen(3000, ()=>{
    console.log("Server on port 3000 has been activated")
})