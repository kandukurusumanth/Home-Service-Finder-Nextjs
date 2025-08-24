"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";


export default function ServicePlaces() {
  const searchParams = useSearchParams();
  const serviceName = searchParams.get("serviceName");
  const id =Number(searchParams.get("id"));
  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState("");
  const [message,setMessage] = useState("")
  const [loading,setloading] = useState("")
  const [placesuggestions,setplacesuggestions] = useState([])
  const [isplacesuggestions,setisplaceSuggestions] = useState(false)
  const getSearchedLocation = async () => {
    try {
      const response = await axios.get("/api/v1/searchplace", {
        params: {
          lat: lat,
          log:log,
          id: id,
        },
      });
      console.log(response)
      if (response.data.data && response.data.data.length > 0) {
        
        setProviders(response.data.data);
      } 
      else{
        setProviders([])
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const Booking = async(provider)=>{
    console.log(provider);
    const isBooked = confirm(`Booking ${provider.user.name} for ${serviceName}`)
    const booking_data = {
      userId:1,
      providerId:provider.id,
      serviceId:Number(id)
    }
    if(isBooked){
        try {
            
            const response = await axios.post('/api/v1/booking',booking_data)
            if(response.data.data){
                   setMessage(
                `An email was sent to ${provider.user.name}. The booking will be confirmed by them.`
              );
              
            }

        } catch (error) {
          alert(`Sorry Booking Failed`)
        }   
    }
  }
  const getPlaceSuggestions = async(searchedPlace)=>{
    console.log(searchedPlace ,"this is the searched palce")
    try {
      const places = await axios.get(`https://api.geoapify.com/v1/geocode/autocomplete?text=${searchedPlace}&format=json&apiKey=98738a9c2264479d90eb49fabe20facf`)
      console.log(places, "these are the places which i have got as response")
      if(places.status==200){
        setplacesuggestions(places.data.results)
      }

       

      
    }
    catch(error){
      console.log(error)
      alert(error.message)
    }
  }
  useEffect(() => {
    
  }, []);

  if (!serviceName || serviceName.length === 0 || !id || id.length === 0) {
    alert("No proper url");
    window.location.href = "/home";
  }
  if(message){
    <p>{message}</p>
  }
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 capitalize">{serviceName} Providers</h1>

      {/* Search Bar with button */}
      <div className="max-w-lg bg-white rounded-xl shadow-lg overflow-hidden mb-8">
        <div className="flex">
            <input
            type="text"
            placeholder={`Search ${serviceName} providers...`}
            className="flex-1 px-4 py-3 text-gray-800 outline-none"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              getPlaceSuggestions(e.target.value)
            }}
            onFocus={()=>{
              setisplaceSuggestions(true)
            }}
            onBlur={()=>{
              setTimeout(() => {
                setisplaceSuggestions(false)
              }, 40);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getSearchedLocation();
              }
            }}
          />
          
          <button
            onClick={getSearchedLocation}
            className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 font-semibold"
          >
            Search
          </button>
        </div>
        {
          isplacesuggestions  && (
            
              placesuggestions.length >0 ? (
                <div>
                  {
                    placesuggestions.map((e)=>{
                    return (
                      <div className="flex cursor-pointer">
                          <h1 className="m-2 font-bold">{e.address_line1}</h1>
                          <p className="m-2 text-gray-300">{e.address_line2}</p>
                      </div>
                    )
                      
                    }
                      
                    
                      
                    )
                  }
              </div>
            )
            :<p className="m-2 font-bold">No Suggestion Found</p>
            
          )
        }
      </div>
      {/* Confirmation Message */}
      {message && (
        <div className=" flex justify-evenly mb-6 p-4 bg-green-100 text-green-700 rounded">
          <p>{message}</p>
          <button className="cursor-pointer" onClick={()=>setMessage("")}>❎</button>
        </div>
      )}
      {/* Providers List */}
      {providers ? (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {providers.map((provider) => (
            <div key={provider.id} className="p-6 bg-white rounded-xl shadow">
              <h2 className="text-xl font-bold">{provider.user.name}</h2>
              <p className="text-gray-600">
                {provider.street}, {provider.city}, {provider.state}
              </p>
              <button
                className="cursor-pointer mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                onClick={()=>Booking(provider)}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No providers found</p>
      )}
    </div>
  );
}
