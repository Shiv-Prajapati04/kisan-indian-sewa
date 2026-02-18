const mongoose = require('mongoose');


const orderSchema = new mongoose.Schema({
    byerid:{
        type:String
    },
    category:{
          type:String
    },
      isOrganic:{
          type:String
    },  name:{
          type:String
    },  price:{
          type:String
    },
      quantity:{
          type:String
    },
      GEMID:{
          type:String
    }
});


module.exports = mongoose.model("sau37product", orderSchema);