function toRad(degree){
    return degree * ((Math.PI)/180)
}
export default function distance(lat1,long1,lat2,long2){
    // main formula central angel = 2*arctan2(a**1/2 , (1-a)**1/2)
    const Radius = 6378
    const latd = toRad(lat2-lat1)
    const longd = toRad(long2-long1)
    const a = Math.sin(latd/2)**2 + 
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(longd/2)**2
    const central_angle =   2 * Math.atan2(Math.sqrt(a) , Math.sqrt(1-a))
    const distance = Radius*central_angle
    console.log(distance)
    return distance
}