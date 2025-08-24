const { default: crudrepository } = require("./crudrepository");
import { PrismaClient } from "@/app/generated/prisma";
const prisma = new PrismaClient()
export default class searchrepository extends crudrepository{
    constructor(){
        super()
    }
    async getAllProvider(data,approx_location) {
        const {minlat,maxlat,minlog,maxlog} = approx_location
        console.log(minlat,maxlat,minlog,maxlog)
        try {
            const respone = await prisma.provider.findMany({
                where:{
                    lat:{gte:minlat,lte:maxlat},
                    log:{gte:minlog,lte:maxlog},
                    services:{
                        some:{
                            id:data.serviceid
                        }
                    },
                    
                },
                include:{
                    user:true
                }
            })
            return respone
        } catch (error) {
            throw error
        }
    }

}