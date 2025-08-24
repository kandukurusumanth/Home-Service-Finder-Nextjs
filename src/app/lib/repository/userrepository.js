import crudrepository from "./crudrepository";
import { PrismaClient } from "@/app/generated/prisma";
const prisma = new PrismaClient()
export default class userrespository extends crudrepository{
    constructor(){
        super(prisma.user)
    }
    async loginRepo(query){
        try {
            const respone = await prisma.user.findUnique({
                where:
                    query
                
            })
            return respone
        } catch (error) {
            throw error
        }
    }
}

