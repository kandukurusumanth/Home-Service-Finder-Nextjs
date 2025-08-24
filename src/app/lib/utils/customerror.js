export default class httpResponse extends Error{
    constructor(message,statusCode){
        super(message)
        this.statusCode= statusCode
    }
}
