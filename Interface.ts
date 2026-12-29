let firstName : string = "Nidhi";
let age : number = 30;
let isloggedIn : boolean = true;

interface User{
    name : string;
    age : number;
    isAdmin : boolean;
}
function greet (user : User) : void {
    console.log(`Hello ${user.name} ! Your age is ${user.age} and You are admin ${user.isAdmin}`)
}
const tester: User = { name : 'Nidhi' , age :33 , isAdmin:true }
greet(tester);
// A Type can contain an interface using intersection &.
// An Interface can extend a type.
// An interface cannot extend a union type directly.
//An interface extend another interface but classes implements interface.

interface LoginData {
    username : string;
    password : string;
    rememberme? : boolean;
}

interface AdminLoginData extends LoginData {
    otp : string;
}

const admin : AdminLoginData = { username : 'nmehla',password : '123@123', rememberme : true , otp : '2222'}

function login(data : AdminLoginData): void {
    console.log(`Logging in ${data.otp}`)
}
login(admin)