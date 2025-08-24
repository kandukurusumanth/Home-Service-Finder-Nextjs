import axios from "axios";

export default async function getCoordinates(place) {
    try {
        const url = "https://nominatim.openstreetmap.org/search";
        const response = await axios.get(url,{
            params: {
                q: place,
                format: "json",
                limit: 1
            },
            headers:{
                "User-Agent":process.env.OSM_USER_AGENT_DEV
            }
        })
        console.log(response.data)
        if (response.data.length > 0) {
            return {
                lat: parseFloat(response.data[0].lat),
                log: parseFloat(response.data[0].lon)
            };
        }
    } catch (error) {
        throw error
    }
    
}
