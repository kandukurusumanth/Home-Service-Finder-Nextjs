var jwt = require('jsonwebtoken');
function createToken(payload){
    return jwt.sign({data: payload}, '1234', { expiresIn: "1h" });

}
function verifyToken(token){
    try {
        let decoded = jwt.verify(token, '1234'); 
        return decoded
    } catch (error) {
        throw error
    }
}
module.exports={
    createToken,
    verifyToken
}
