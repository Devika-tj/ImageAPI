const express=require('express')
const app=express()
const Image=require('./routes/ImageRoutes')

app.use(express.json())
app.use('/api',Image)

const PORT=4500
app.listen(PORT,()=>{
    console.log(`server is running ${PORT}`)
})