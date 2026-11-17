const mongoose = require('mongoose')

const authSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        default:"user",
        enum:["user","admin"],
    },
    status: {
  type: String,
  default: "active",
  enum: ["active", "inactive"],
},

lastLogin: {
  type: Date,
  default: null,
},
// Profile Details
    firstName: {
      type: String,
      default: "",
      trim: true,
    },

    lastName: {
      type: String,
      default: "",
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    // Address Details
    country: {
      type: String,
      default: "India",
    },

    state: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      default: "",
    },

    pinCode: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);


const authModel= new mongoose.model("user",authSchema)

module.exports = authModel