import { SearchPlaces } from "@/app/lib/service/searchservice";
import { NextResponse } from "next/server";

export async function GET(request){
    try {
        const searchParams = request.nextUrl.searchParams;
        const lat = Number(searchParams.get('lat'))
        const serviceid = Number(searchParams.get('id'))
        const log = Number(searchParams.get('log'))
        const data = {lat:lat,log:log,serviceid:serviceid}
        const respone = await SearchPlaces(data)
        return NextResponse.json({data:respone},{status:200})
    } catch (error) {
        return NextResponse.json({error:error})
    }
}