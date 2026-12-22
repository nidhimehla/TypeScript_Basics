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