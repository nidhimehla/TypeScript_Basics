let user : string[] = ['Nidhi','Avi'];
let scores: Array<number> = [95,75]
console.log(typeof scores)
scores.push(85);
const value = scores[2];
const len = scores.length;//length of an array
console.log(`${value} + ${len}`);
const rem = scores.splice(0,3);//splice(index,count_of_elements_to_remove)
console.log(`${rem}`);
console.log(typeof `${rem}`);
console.log(user);
console.log(user.pop());//Remove the last element
console.log(user.shift());//Remove the first element
console.log(user);
console.log(user.unshift('Nidhi','Avi'));//Add element(s) to the beginning in this order, returns no. of elements added.
console.log(user);
console.log(user.includes('Avi'));//return true or false dependening on element present in an array or not.
console.log(user.indexOf('Avi'));//return index of an element; return -1 if element not present
console.log(user.push('Avi'));
console.log(user);
const usersFilter : string[] = user.filter(u=> u. startsWith('A'));//Return new array with matched values
console.log(usersFilter);

const usersMap : string[] = user.map(u=> u.toUpperCase());//Transform each element
console.log(usersMap);
const element = user.find(u=>  u === 'Avi' );//Find the first match and return the element
console.log(element);
const elementIndex = user.findIndex(u=>  u === 'Nidhi' );//Find the first match and return the element's index
console.log(elementIndex);
console.log(user.join(','));//Convert array to string
// print array element iteration each element
user.forEach(u=> console.log(u));
