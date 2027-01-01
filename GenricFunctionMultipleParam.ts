interface LoginRequest{
    username : string,
    password : string
}
interface LoginResponse {
    token : string,
    success : boolean
}
interface ApiClient<TRequest , TResponse>{
    send(data :TRequest) : Promise<TResponse>
}
const loginClient : ApiClient <LoginRequest , LoginResponse> = {
    async send(data) {
        
        console.log(data.username);
        return {
            token : "abc123",
            success : true
        }
    }
}
const result = await loginClient.send({
    username: "Nidhi",
    password: "12345"
});
console.log(result.token);