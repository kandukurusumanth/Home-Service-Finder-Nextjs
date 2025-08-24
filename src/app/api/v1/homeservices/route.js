import { createNewService, getAllhomeServices } from "@/app/lib/service/homeservices";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const allServices = await getAllhomeServices()
        return NextResponse.json({data:allServices},{status:200})
    } catch (error) {
        return NextResponse.json({error:error},{status:500})
    }
}
export async function POST(req) {
    try {
        const body = await req.json()
        const newService = await createNewService(body)
        return NextResponse.json({data:newService},{status:201})
    } catch (error) {
        return NextResponse.json({error:error},{status:500})
    }
}
