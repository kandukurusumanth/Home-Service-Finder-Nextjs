import { createNewBookingService, updateBookingStatus } from "@/app/lib/service/bookingservice";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json()
        const response = await createNewBookingService(body)
        return NextResponse.json({data:response},{status:201})
    } catch (error) {
        return NextResponse.json({error:error},{status:500})
        
    }
}
export async function PATCH(req) {
    try {
        const searchParams = req.nextUrl.searchParams;
        const body = await req.json()
        const querydata = searchParams.get("querydata")
        const data = {...querydata,...body}
        const stautsupdate = await updateBookingStatus(data)
        return NextResponse.json({data:stautsupdate},{status:200})
    } catch (error) {
        return NextResponse.json({error:error})
    }
}
