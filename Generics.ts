import { array } from "node:stream/iter";

//return type inference. No return type mention below but typescript infer return type as any.
function getText(arr : any[]){
    console.log(arr[0]);
    return arr[0];
}
const result1 = getText(['Nidhi','Avi']);
const result2 = getText([1,2,3]);
const result3 = getText([true,false]);
console.log(`${result1} "+" ${result2} "+" ${result3}`);
//Generic example
function getText2<T>(arr : T[]):T[]{
console.log(arr[0]);
return arr;
}
const result4 = getText2<string | number | boolean>(['Nidhi',1,2,false]);
console.log(result4);
//Syntax
function identity<T>(value:T):T{
    return value;
}
const output1 = identity<string>("Siddharth");
console.log(output1);
