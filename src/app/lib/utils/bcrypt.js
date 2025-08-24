const bcrypt = require('bcrypt');
function hashPassword(plainpassword){
    return bcrypt.hashSync(plainpassword,+10)

}
function comparePassword(myPlaintextPassword,hash){
    console.log(myPlaintextPassword,hash ,"this is the myplain text password and hash")
    const x = bcrypt.compareSync(myPlaintextPassword, hash);
    console.log(x)
    return bcrypt.compareSync(myPlaintextPassword, hash);
}
module.exports={
    hashPassword,
    comparePassword
}