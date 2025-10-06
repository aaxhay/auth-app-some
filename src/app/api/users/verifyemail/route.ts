import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { ErrorIcon } from "react-hot-toast";


export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json();
        const {token} = reqBody;

        const user = await User.findOne({token});

        if(!user){
            return NextResponse.json({message:"Invalid Token"})
        }

        user.isVerified = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiery = undefined;
        await user.save();

    } catch (error:any) {
        return NextResponse.json({error:error.message})
    }
}