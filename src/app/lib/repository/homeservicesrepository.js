const { default: crudrepository } = require("./crudrepository");
import { PrismaClient } from "@/app/generated/prisma"
const prisma = new PrismaClient()

export default class homeservicesrepository extends crudrepository{
    constructor(){
        super(prisma.services)
    }
}