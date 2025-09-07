import express,{Router} from 'express'

import {userSchema} from './user.schema.js'
const router = Router()

router.post('/signup',(req,res)=>{
    const result = userSchema.safeParse(req.body)

    console.log('result : ', result)

    if(!result.success){
        res.status(400).json({
            error:result.error
        })
    }

    const validData = result.data;

    console.log('valid data : ',validData)

    res.json({
        message:'user created success',
        user:validData
    })
})

export default router;





