import { retry } from "./retry.js";

let count = 0;
async function LoginApi():Promise<string>{
    count++;
    console.log("Calling Login Api");
    if(count <3){
        throw new Error("500 Internal Server error");
    }
    return "200 Ok -Login Sucessful";
}
async function main() {

        const response = await retry(LoginApi,5);
        console.log(response);
}
main();