const { PrismaClient } = require("@/app/generated/prisma");
const { default: crudrepository } = require("./crudrepository");
const prisma = new PrismaClient()
export default class bookingrepository extends crudrepository{
    constructor(){
        super(prisma.booking)
    }
}