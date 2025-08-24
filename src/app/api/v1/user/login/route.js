import { NextResponse } from "next/server";

const { Loginservice } = require("@/app/lib/service/userservice");

export async function POST(req) {
    try {
        const logindata = await req.json()
        const isUser = await Loginservice(logindata)
        return NextResponse.json({data:isUser},{status:200})
    } catch (error) {
        console.log(error , "this is the error" , error.message)
        return NextResponse.json({error:error.message},{status:error.statusCode || 500})
    }
}
