import { Prisma } from "@/app/generated/prisma"

export default class crudrepository{
    constructor(model){
        
        this.model = model

    }
    async create(data) {
        try {
            const respone = await this.model.create({
                data:data
            })
            return respone
        } catch (error) {
            throw error
        }
        
    }
    async getAll(querydata){
        try {
            const respone = await this.model.findMany()
            return respone
        } catch (error) {
            throw error
        }
    }
    async getById(id){
        try {
            const respone = await this.model.findUnique({
                where:{
                    id:id
                }
            })
            return respone
        } catch (error) {
            throw error
        }
    }
    async update(updatequery,updatevalue){
        try {
            const response = await this.model.update({
                where:updatequery,
                data:updatevalue
            })
            return response
        } catch (error) {
            throw error
        }
    }
}
