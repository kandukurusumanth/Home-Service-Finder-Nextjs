const { createNewUser } = require("@/app/lib/service/userservice");
const { NextResponse } = require("next/server");


export async function POST(req) {
    try {
        const body = await req.json()
        console.log(body , "this is the body parmas")
        const user = await createNewUser(body)
        return NextResponse.json({token:user},{status:201})
    } catch (error) {
        const errormessage= error.message || error 
        return NextResponse.json({error:errormessage},{status:error.statusCode || 500})
    }
}
