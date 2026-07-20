import { User } from "../models/user.models.js"
import { ApiResponse } from "../utils/api-response.js";
const registerUser = async function(req, res){
    const {email, password, username} = req.body();

    if(!email || !password || !username)return  new ApiResponse(401).json({message : "Please fill all the fields"})

    const UserPresent = User.findOne(
        $or = ["email", "username"]
    )

    if(UserPresent)return new ApiResponse(401).json({message : "User already exists"})

    User.generateAccessToken
}