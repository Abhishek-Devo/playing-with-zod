import express from 'express'

import router from './user.routes.js'

const app = express()

app.use(express.json())


app.use('/user',router)

app.get('/',(req,res)=>{
    res.status(200).json({
        msg:"hello there "
    })
})

app.listen(3000,()=>{console.log("server is running....")})



