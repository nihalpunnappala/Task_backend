const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    service:{
        type:String,
        required:true
    },
    bookingdate:{
        type:Date,
        required:true
    },
    status:{
        type:String,
        default:'Pending'
    },
    amount:{
        type:Number,
        required:true
    }

});

const customerrs = mongoose.model('customerrs', customerSchema);
module.exports = customerrs;