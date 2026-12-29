const browsers : string[] = ["chrome","mozilla"];//Array of strings
const statusCode : number[] = [200,500];//Array of numbers
const users : {name : string, locked : boolean}[] = [
    { name :"Nidhi", locked: false},
    { name : "Avi", locked : true }
]
console.log(users);
const tags : readonly string [] = ['@smoke', '@regression'];
//tags.push('@new');
const credentials : [string ,string] = ['standard_user','password'];
const viewport : [width : number , length : number] = [1280,720];
const [user1, pass] = credentials;
console.log(user1);
console.log(pass);
let anything : any = 'hello';
anything = 42;
console.log(anything);
let response : unknown = JSON.parse('{"id":1}');
if (typeof response ==='object' && response !== null && 'id' in response)
{
    console.log(response.id)
}
function fail(message: string): never { throw new Error(message);
// never → never returns normally
}
type BrowserName = 'chrome' | 'firefox' | 'safari';
let target :BrowserName = 'safari';
//union select inputs from browser type options

type ENV = 'qa' |'stage' | 'prod';
function baseURL ( env : ENV) : void {
    console.log(`https://${env}.myapp.com`)
}
baseURL('prod');
let orderID : string | number = 101;
orderID = 'ORD-101';
//Object types, optional and readonly
type User = {
    readonly id : number,
    username : string,
    password : string,
    role? : 'admin' | 'buyer'; //optional property ?
};
const user : User = { id : 1, username : 'Nidhi', password : '123@abc', role : 'admin'}
//user.id = 2; Cannot assign to 'id' because it is a read-only property.
console.log(user.role?.toUpperCase());//print undefined 
//Intersection types
type Timestamp = { createdAt : Date , updatedAt : Date}
type products = { name : string , price : number}
type ProductRecord = Timestamp & products;
const Product : ProductRecord = {
    name : 'Backpack',
    price : 400,
    createdAt : new Date(),
    updatedAt : new Date()
}
console.log(Product);