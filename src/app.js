import express from "express"

const app = express();

app.use((req , res) =>{
    res.send("Hello from serversss")
})

app.listen(3000, () =>{
    console.log("server is listening on port 3000")
})