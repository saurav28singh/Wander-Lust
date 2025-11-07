class ExpressError extends error {
    constructor(statusCode,message){
        super();
        this.statusCode = statusCode;
        this.message = message;

    }
}