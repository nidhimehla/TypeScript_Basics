import { error } from "node:console";
/*1. Call Stack
Correct. The Call Stack executes synchronous JavaScript statements, one at a time.
2. Timers and event callbacks
Generally correct. When JavaScript encounters setTimeout, it registers the timer. The callback is scheduled to run later as a task (often called a macrotask).

It does not execute immediately.
3. Promises
Correct. Promise callbacks such as .then(), .catch() and .finally() are microtasks.

After synchronous execution finishes, JavaScript processes pending microtasks before moving on to the next task, such as a timer callback.
4. async/await — important correction
Your understanding needs a small adjustment here.

When an async function is called:
- It executes synchronously until it encounters await.
- At await, the function pauses and returns control to the caller.
- Once the awaited Promise settles, the remaining code inside the async function is scheduled as a microtask.
- It does not jump to the next macrotask immediately.

Event Loop
Correct. The Event Loop coordinates execution between the Call Stack and queued callbacks.

*/
function login(): Promise<string> {
return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Login Successfully");
    },0);
});
}
login().then((message)=>{
    console.log(message);
});
console.log("Next Statement");
function checkage(age : number):Promise<string>{
    return new Promise((resolve,reject)=>{
        if(age >= 18 ){
            resolve("Eligible")
        }
        else{
            reject("Not Eligible")
        }
    });
}
checkage(15).then((message)=> console.log(message)).catch((error)=> console.log(error))
async function checking(){
    try {
        const output = await checkage(17);
        console.log(output);
    }
    catch(error){
        console.log(`Login failed : "${error}`)
    }

}
checking();
