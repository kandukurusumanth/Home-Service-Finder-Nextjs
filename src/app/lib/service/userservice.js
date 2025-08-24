import { comparePassword, hashPassword } from "../utils/bcrypt"
import httpResponse from "../utils/customerror"
import { createToken } from "../utils/jwtutils"

const { default: userrespository } = require("../repository/userrepository")

const userservice = new userrespository()
export async function createNewUser(data) {
    try {
        data.password = hashPassword(data.password)
        console.log(data,"this is before the service")
        const user = await userservice.create(data)
        if(user){
            return createToken(user)
        }
        throw new httpResponse('server failed try again',500)
    } catch (error) {
        console.log(error , "this is the error")
        console.log("this is the error",error.code , error.key)
        if(error.code==='P2002'){
            
            throw new httpResponse('Unique constraint failed',409)
        }
        throw error
    }
}
export async function Loginservice(data) {
    try {
        console.log(data,"this is the data")
        const loginUser = await userservice.loginRepo({email:data.email})
        console.log(loginUser , "this the login user")
        if(!loginUser){
            throw new httpResponse("no email exist",404)

        }
        if(!comparePassword(data.password,loginUser.password)){
            console.log("came here as wrong password")
            throw new httpResponse("incorrect password",401)
        }
        return createToken(loginUser)
    } catch (error) {
        throw error
    }
}
