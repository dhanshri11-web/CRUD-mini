const express = require('express')

const bookcontrollar = require('../controllar/bookcontrollar')

const route = express.Router()

route.get('/all',bookcontrollar.getbookdata)
route.post('/add',bookcontrollar.postbooks)

// route.get('/:id', bookcontrollar.getBookById);  


module.exports = route