import { log } from "node:console";

type Credentials = {
    username : string;
    password : string;
}

function login (creds : Credentials): void {
    console.log(`Logging in with ${creds.username}`)
}

login({
    username: "Nidhi",
    password: "123456"
});  
type Status = "success" | "failure";
function checkstatus (status: Status) : void {
    if(status === "success"){
        console.log(`${status}`)
        console.log('Operation completed successfully');
    }
    else{
        console.log(`${status}`)
        console.log('Operation failed')
    }
}
checkstatus("success");
checkstatus("failure");

type StringOrNumber = string | number;
function checkInput(Input : StringOrNumber) : void {
    if(typeof Input === "string"){
        console.log(`${Input}`)
        console.log('Input is string')
    }
    else{
        console.log(`${Input}`)
        console.log('Input is number')
    }
}

checkInput("Hello");
checkInput(24);