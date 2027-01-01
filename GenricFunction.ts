import console from "node:console"

interface Repository<T> {
    add(data : T): void,
    get() : T
}
interface User {
    id : number,
    name : string
}
const userRepo : Repository<User> ={
    add(data) {
        //console.log(data);
    },
    get(){
        return {
            id : 1,
            name : 'Nidhi'
        }
    }
}
userRepo.add({  id : 2,
            name : 'Avi' })
        console.log(userRepo.get());