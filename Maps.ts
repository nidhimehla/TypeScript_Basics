let creds = new Map<string,string>();
creds.set("username","nmehla");
creds.set("password","abc123");
console.log(creds);//Map(2) { 'username' => 'nmehla', 'password' => 'abc123' }
console.log(creds.size);// 2 : print number of key value pairs in map
console.log(creds.get("password"));//takes key as an input and get it value to print an array.
const b : boolean = creds.has("username");
console.log(b);//print true/false if key is present in map or not.
//console.log(creds.clear);//[Function: clear] clears/remove all elements in an array
//console.log(creds.delete("password"))//return true if key is present and delete it: returns false if key not present;
console.log(creds);
for(let [k,v] of creds.entries()){
    if(k === "username"){
        console.log(`Key is present  and is value is ${v}`)
    }
console.log(`${k}--> ${v}`);
}
for (let k of creds.keys()){
    console.log(`${k}`)
}
for(let v of creds.values()){
    console.log(`${v}`)
}
const input = new Map<string,number>;
for(let i=1; i<=10;i++){
 input.set(`number${i}`,i);
}
console.log(input);
for(let[k,v] of input.entries()){
    if(v%2 === 0){
        console.log(`Key : ${k} and value : ${v}`)
    }
}