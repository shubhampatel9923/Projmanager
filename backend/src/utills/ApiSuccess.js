class ApiSuccess {
    constructor(statusCode, message = "Success", data = null) {
        this.statusCode = statusCode;
        this.success = true;
        this.message = message;
        this.data = data;
    }

    send(res) {
        return res.status(this.statusCode).json({
            success: this.success,
            message: this.message,
            data: this.data,
        });
    }
}

export default ApiSuccess;
