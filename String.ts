let str: string = "I am learning Playwright Automation";
console.log(str.length);//length prints length of string
console.log(str.toUpperCase());//print upper case string of str.
console.log(str);
console.log(str.includes('Automation'));//returns true if substring present in string: false if not present.
console.log(str.replace('Automation',''));//print updated string after replacing. 
console.log(str);//original str remain as is.
console.log(str.substring(0,20));//returns updated string from start index till end ondex in 2 param.
const String_Array : Array<string> = str.split(' ')
console.log(typeof String_Array);
console.log(String_Array);
