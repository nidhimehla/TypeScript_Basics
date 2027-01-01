import { retry } from "./GenricRetryUtlity.js";
async function flakyOperation(): Promise<string>{
  const value : number =  Math.random();
  console.log(value);
if(value<0.7){
    throw new Error("Random Failure");
}
return "Success";
}
async function main(){
const result = await retry(flakyOperation,5);
console.log(result);
}
main();