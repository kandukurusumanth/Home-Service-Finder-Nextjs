import homeservicesrepository from "../repository/homeservicesrepository"

const homeservices = new homeservicesrepository()
export async function getAllhomeServices(params) {
    try {
        const allServices = await homeservices.getAll()
        return allServices
    } catch (error) {
        throw error
    }
}
export async function createNewService(data) {
    try {
        console.log(data,"this is data to create new service")
        const newService = await homeservices.create(data)
        return newService
    } catch (error) {
        throw error
    }
    
}

