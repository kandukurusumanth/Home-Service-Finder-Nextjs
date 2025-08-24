import searchrepository from "../repository/serachrepository"
import httpResponse from "../utils/customerror"
import approxiamtiondistance from "../utils/distanceapproxiamtion"
import distance from "../utils/haversineformula"
import getCoordinates from "../utils/namestocoord"

const searchservice = new searchrepository()
export async function SearchPlaces(data) {
    try {
        const user_location = await getCoordinates(data.place)
        console.log(user_location ,"these are the user location")
        if(!user_location){
            throw new Error('no able to detect location',404)
        }
        
        const approx_location = approxiamtiondistance(user_location.lat,user_location.log)
        const respone = await searchservice.getAllProvider(data,approx_location)
        console.log(respone,"this is the response")
        if(!respone){
            throw new httpResponse('no data found',404)
        }
        const correct_location = respone.filter((ele)=>{
            console.log(ele , "this the ele from the filter",ele.log,ele.lat,user_location.lat,user_location.lon)
            if(distance(ele.lat,ele.log,Number(user_location.lat),Number(user_location.log))<=50){
                return ele
            }
        })
        return correct_location
    } catch (error) {
        throw error
    }
    
}