import { NextRequest,NextResponse } from "next/server";
import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { log } from "node:console";


connect();

export async function POST(request : NextRequest){
try {
    const reqBody = await request.json();
    const {email,password} = reqBody;
    
    const user = await User.findOne({email});

    if(!user){
        console.log("user doesn't exist");
        return NextResponse.json({message : "User not found!"});
    }

    const verifyUser = await bcrypt.compare(password,user.password);
    if(!verifyUser){
        console.log("wrong credentials")
        return NextResponse.json({message:"invalid"})
    }
    
    const tokenData = {
        id : user._id,
        email : user.email,
        username : user.username
    }

    const token = await jwt.sign(tokenData,process.env.TOKEN_SECRET!);

    const response = NextResponse.json({message:"logged in Sucessfully",success:true})
    
    response.cookies.set('token',token,{httpOnly:true});

    return response;

} catch (error:any) {
    console.log("some error in catch part",error.message);
    return NextResponse.json({error:error.message},{status:500})
}
}