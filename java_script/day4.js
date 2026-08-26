// method used to crear string
// const str1 ="kunal chaure";
// const str2 ='the strick is coming';
// const str3 =`hellow world`; //  backtick is one of the modern way to create string , it also support multi line string

// console.log(str1,str2,str3);

// example of it (uses)

// const per = `0.1`;
// const name = `increase ${per} daily 
// --atomic habit`
// console.log(name);

// const amy =" the strick is coming";
// console.log(amy.length);   // it will give the length of string
// console.log(amy.toUpperCase()); // it will convert the string into uppercase
// console.log(amy.toLowerCase()); // it will convert the string into lowercase

// console.log(amy[2]); // it will give the character at index 3
// console.log(amy.indexOf("strick")); // it will give the index of string

// const amy =" the strick is coming st strick";
// console.log(amy.indexOf("st")); // it will give the index of firt occurence of string only
// console.log(amy.lastIndexOf("st")); // it will give the index of last occurence of string only
// console.log(amy.includes("strick")); // it will give the boolean value if string is present or not
// console.log(amy.includes("ool")); //it will return false as ool is not present in amy string

//slice method

const coder =`   the coder   army      `;
// console.log(coder.slice(0,3)); // it will slice the string from index 0 to 3 but 3 is not included
// console.log(coder.slice(4)); // it will slice the string from index 4 to end of string
// console.log(coder.slice(-4)); // it will slice the string from last 4 character to end of string
// console.log(coder.slice(-7,-3)); // it will slice the string from last 7 character to last 3 character but 3 is not included
// console.log(coder.replace("army","group")); // it will replace the first occurence of string only
// console.log(coder.replaceAll("r","R")); // it will replace all the occurence of string
console.log(coder.trim()); // it will remove the extra spaces from start and end of string
console.log(coder.trimStart()); // it will remove the extra spaces from start of string
console.log(coder.trimEnd()); // it will remove the extra spaces from end of string

// concatination of string
// const srt1 = `kunal`;
// const srt2 = `chaure`;
// const srt3 =srt1 +" "+srt2;
// console.log(srt3);

// console.log(11 + " kunal"); // it will convert number into string and then concatinate
// console.log( 11+99 + " kunal"); // it will first add the number and then convert into string and then concatinate
// console.log(11*34 + ' kunal'); // it will first multiply the number and then convert into string and then concatinate

// once again trim function very important 
// const str =`     kunal chaure    `;
// console.log(str.trim()); // it will remove the extra spaces from start and end of string but never form between the string
// it is very useful when we take input from user because user can give extra spaces by mistake so it will remove that extra spaces and also it is used in backend aswell

// const name = "kunal anil sunil nitin abhi om sharvin anu siddhu nishu(chiku) ladu";
// console.log(name.split(" ")); // it will convert string into array on the basis of given parameter here space is given so it will convert string into array on the basis of space


                           /* date in javascript */ 

 const now = new Date();
//  console.log(now);
//  console.log(now.toString()); // it will convert date into string
console.log(now.getTime()); // it will give the time in milliseconds it is running from 1 jan 1970 to now
console.log(now.getDay());
console.log(now.getDate()); 
console.log(now.getMonth()); // month start from 0 to 11 just like array not for day date ..
