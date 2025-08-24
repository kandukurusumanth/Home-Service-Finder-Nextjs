export default function approxiamtiondistance(lat,log){
    console.log("came here to the approxmation")
    const approxdistance = Number(process.env.BOX_CIRCLE)
    const approxlat = approxdistance / 111;
    const approxlog = approxdistance / (111 * Math.cos(lat * Math.PI / 180));
    const minlat = lat-approxlat
    const maxlat = lat+approxlat
    const minlog = log-approxlog
    const maxlog = log+approxlog
    console.log(minlat,maxlat,minlog,maxlog , "these are the printed things")
    return {
        minlat:minlat,
        maxlat:maxlat,
        minlog:minlog,
        maxlog:maxlog
    }
}