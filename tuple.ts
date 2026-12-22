/*
A tuple is an array where:
- The number of elements is fixed.
- Each position has a predefined data type.
- The order of elements matters.
Think of it as a strictly structured array.
*/
let user : [string,number];
user = ["Nidhi",33];
console.log(user[0]);
console.log(user[1]);
function getUser() : [string,number]{
 return ['Avi',36]
}
const getuser = getUser();
console.log(getuser);
let coordinate : [number,number];
coordinate = [28.6139, 77.2090];
const [ longitude,latitude] = coordinate;
console.log(longitude);
console.log(latitude);
let college : [ string , number?]
college = ['RCEW'];
console.log(college);
