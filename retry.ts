export async function retry<T>( fn : ()=> Promise<T>, retries : number):Promise<T>{
    for(let i =1;i<=retries;i++){
        try{
            return await fn();
        }
        catch(error){
            console.log(`Retry ${i} failed. Retrying ...`)
            if(i=== retries){
                throw error;
            }
        }
    }

    throw new Error("All Retry failed")
}