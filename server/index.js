const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
const UserModel = require('./models/Users')


dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)

app.get('/', (req,res) => {
    UserModel.find({})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.get('/getUser/:id', (req, res) => {
    const id = req.params.id

    UserModel.findById({_id:id})
        .then(user => res.json(user))
        .catch(err => res.json(err))
})
app.put('/updateUser/:id', (req,res) => {
    const {id} = req.params
    const {name, email, age} = req.body
    UserModel.findByIdAndUpdate({_id:id}, {
    name: name,
    email: email,
    age: age,
    })
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.post('/createUser', (req,res) => {
    UserModel.create(req.body)
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.delete('/deleteUser/:id', (req,res) => {
    const {id} = req.params
    UserModel.findByIdAndDelete({_id:id})
    .then(res => res.json(res))
    .catch(err => res.json(err))
})

app.listen(3000, () => {
    console.log("server is running on port 3000")
})
