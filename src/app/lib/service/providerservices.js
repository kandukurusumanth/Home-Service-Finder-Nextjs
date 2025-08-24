import providerrepository from "../repository/providerrepository"

const providerservice = new providerrepository()
export async function createNewServiceProvider(data) {
    try {
        console.log(data,"this is from the service layer")
        const provider = await providerservice.createprovider(data)
        return provider
    } catch (error) {
        throw error
    }
}
