const express=require('express')
const router=express.Router()

let data=[{"id":1,"imageName": "something", "imageURL": "somehing.png", "imageDetails": "hellothere"},
    { "id":2,"imageName": "wwwwwwwww", "imageURL": "wwwwwwwww.png",  "imageDetails": "hellothere"},
    { "id":3,"imageName": "wwwwwwwww",  "imageURL": "wwwwwwwww.png","imageDetails": "hello"}
]

router.get('/',(res,req)=>{
    res.json(data)
})

router.post('/',(res,req)=>{
    const {imageName,imageURL,imageDetails}=req.body
    const NewImage={
        imageName,
        imageURL,
        imageDetails
    }
    data.push(NewImage)
    res.json(data)
})
router.put('/:id',(res,req)=>{
    const Image=image.find(u=u.id==req.paramas.id)
       const {imageName,imageURL,imageDetails}=req.body
       if(data=Image){
        imageName= Name,
        imageURL= url,
        imageDetails= imageDetails
        res.json(data)
}else{
    res.status(404)
}
    
})
router.put('/:id',(res,req)=>{
    const {imageName,imageURL,imageDetails}=req.body
       if (index !=-1){
       const index=data.findofIndex(u=u.id==req.paramas.id)
       const image=data.splice(request[0])
       res.json(data)
       }else
        res.statusCode(404)
    
})
module.exports=router