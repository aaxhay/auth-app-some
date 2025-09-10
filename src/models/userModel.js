import { verify } from "crypto";
import mongoose from "mongoose";

const userModel = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password : {
    type : String,
    required : true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
  forgotpasswordtoken: String,
  forgotpasswordtokenExpiery: Date,
  verifyToken: String,
  verifyTokenExpiery: Date,
});

const User = mongoose.models.users || mongoose.model("user", userModel);
export default User;
