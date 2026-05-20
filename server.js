const userModal = require('./model/user.modal');
const UserModel = require('./model/user.modal');
const express = require('express')
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('view engine', 'ejs')


app.get('/', async (req, res) => {
    const users = await UserModel.find()
    res.render('index', { users })
})

app.post('/create', async (req, res) => {
    const { username, email, image } = req.body

    await UserModel.create({
        username,
        email,
        image
    })

    res.redirect('/')
})



app.get('/delete/:id', async (req,res)=>{

    const data = await userModal.findByIdAndDelete(req.params.id)
    res.redirect('/')
    


})


app.get('/edit/:id',async (req,res)=>{

    const user = await userModal.findByIdAndUpdate(req.params.id)
    res.render('edit',{user})



})



app.post('/update/:id', async (req, res) => {
    const { username, email, image } = req.body

    await UserModel.findByIdAndUpdate(req.params.id, {
        username,
        email,
        image
    })

    res.redirect('/')
})




app.listen(3000,()=>{
console.log("Listening on port 3000")
})
