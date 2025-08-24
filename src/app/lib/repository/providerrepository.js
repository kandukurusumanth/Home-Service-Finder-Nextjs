import Login from "@/app/user/login/page";
import httpResponse from "../utils/customerror";
import crudrepository from "./crudrepository";
import { PrismaClient } from "@/app/generated/prisma";
const prisma = new PrismaClient()
export default class providerrepository extends crudrepository{
    constructor(){
        super(prisma.provider)
    }
    async createprovider(data){
        const userData = data.map((ele)=>{
            const {name,email,phonenumber,role,password,...providerinfo}=ele
            if(!name || !email || !phonenumber || !password || !role || role!=="PROVIDER"){
                throw new httpResponse("Some fields are missing",400)
            }
           
            return {name:name,email:email,phonenumber:phonenumber,role:role,password:password}

        })
        try {
            return await prisma.$transaction(async (tx)=>{
                const users = []
                for (const userinfo of userData) {
                        const newUser = await tx.user.create({
                        data: userinfo,
                    });
                    users.push(newUser);
                }
                if(!users){
                    throw new httpResponse("no proper insertion of data done",400)
                }
                const providersData = data.map(ele => {
                    const user = users.find(u=>ele.email===u.email)
                    if (!user) throw new httpResponse("User not found for provider", 400);
                    console.log(user)
                    const { lat, log, street, city, state, availableFrom, availableTo, services } = ele;
                    if (!lat || !log || !street || !city || !state || !availableFrom || !availableTo || !services) {
                        throw new httpResponse("Provider fields missing", 400);
                    }
                    const servicesObject = []
                    services.forEach(element => {
                        servicesObject.push({id:element})
                    });
                    return {lat:lat,log:log,street:street,city:city,state:state,availableFrom:availableFrom,availableTo:availableTo,services:{connect:servicesObject},userId:user.id}
                })
                const allprovider_at_once = []
                for(const providerinfo of providersData){
                    console.log(providerinfo ,"this is the providerinfo",Array.isArray(providerinfo.services))
                    const newprovider = await tx.provider.create({
                        data:providerinfo
                    })
                    allprovider_at_once.push(newprovider)
                    

                }
                return allprovider_at_once
                
            }) 
            
        } catch (error) {
            console.log(error.message, "validation failed")
            throw error
        }
    }
}