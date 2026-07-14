const mongoose = require('mongoose')

const bookschema = new mongoose.Schema({
    bookname:{
        type:String,
        require:true
    },
    author:{
        type:String,
        require:true
    },
    price:{
        type:Number,
        require:true
    },
    category:{
       type:String
    },
    img:{
        type:String,require:true
    }
})

module.exports = mongoose.model('book',bookschema)