import express from "express"
import mongoose from "mongoose"
import userRouter from "./routes/userRouter.js"
import Jwt from "jsonwebtoken"
import productRouter from "./routes/productRouter.js"




const mongourl = "mongodb+srv://admin:1234@cluster0.pelvbrv.mongodb.net/?appName=Cluster0"

mongoose.connect(mongourl).then(
    ()=>{
        console.log("Connected to MongoDB Cluster")
    }
)

const app = express()
app.use(express.json())

app.use((req, res, next)=>{
    const autherizationHeader = req.headers.authorization
    if (autherizationHeader != null){
        const token = autherizationHeader.replace("Bearer ", "")
        console.log(token)

        Jwt.verify(token,"secretKey",
            (error, content)=>{

                if (content == null){
                    console.log("invalid token")

                    res.json({
                        message: "Invalid token"
                    })
                }
                else{
                    console.log(content)
                    req.user = content
                    next()
                }

            }
        )
    }
    else{
        next()
    }

})

app.listen(3000, ()=>{
    console.log("server is running on port 3000")
})

app.use("/users", userRouter)
app.use("/products",productRouter)