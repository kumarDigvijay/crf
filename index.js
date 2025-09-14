const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')
const csrf = require('csurf')
const csurf = require('csurf')


app.use(cookieParser())
const csrfProtection = csrf({ cookie: true })

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.get('/myform', csrfProtection, (req, res) => {
    res.render('myform', { csrfToken: req.csrfToken() })
})

app.post('/submit',(req,res)=>{
    res.send(req.body)
})

app.listen(3000, () => {
    console.log('server is on 3000');
})