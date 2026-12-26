function greet (name : string) : string ;
function greet (age : number) : string ;
function greet ( value : string | number) : string {
    if(typeof value === "string"){
        return `Hi ${value}`
    }
        else
        return `Your age is ${value}`
    }

const name = greet('Nidhi');
const age = greet(33);
//const bool = greet(true);//No overload matches this call.
console.log(name);
console.log(age);