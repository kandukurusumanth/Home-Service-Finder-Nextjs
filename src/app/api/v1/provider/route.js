import { createNewServiceProvider } from "@/app/lib/service/providerservices"
import confirmationHtml from "@/app/lib/utils/confimrationhtml"



import { NextResponse } from "next/server"
export async function POST(req) {
    try {
        const body = await req.json()
        const provider = await createNewServiceProvider(body)
        return NextResponse.json({data:provider},{status:201})
    } catch (error) {
        return NextResponse.json({error:error},{status:500})
    }
}
export async function GET() {
    console.log("came here to send the gmail",confirmationHtml)
    
   return NextResponse.json({message:"message was sent"})
}