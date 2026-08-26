/*                                       array                                    */

// let marks1 = 100;
// let marks2 = 90;
// let marks3 = 80;
// let marks4 = 70;
// let marks5 = 60;
// let marks6 = 50;
// let marks7 = 40;

// this is not a good way to store the data because if we have more data then it will be difficult to store and also to access the data
// console.log(typeof marks1); // it will give the type of numder 

// to solve this problem we have array in js
// array is a collection of similar data types
// array is a object in js
// array is a dynamic in nature means we can add or remove the data from array
// array is a ordered collection of data means data is stored in the form of index
// array is a zero based index means index starts from 0
// array is a mutable means we can change the data in array 
// array is a heterogenous means we can store different data types in array

// let marks = [100, 90, 80, 70, 60, 50, 40]; // this is the correct way to store the data
//  marks[2] = 85; // we can change the data in array
//  console.log(marks[8]); // it will give undefined because index 8 is not present in array
//  marks.push(100); // it will add the data at the end of array
//  marks.push('this is sterling');
//  marks.pop(); // it will remove the last element from array
//  marks.unshift(200); // it will add the data at the start of array
//  marks.shift(); // it will remove the first element from array
//  console.log(marks[6]);
// console.log(marks);
// console.log(typeof marks); // it will give the type of object because array is an object in js very important

// let kunal =[`kunal`,19,11,true]; // we can store different data types in array
// console.log(kunal.length)
// console.log(kunal);

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// // const brr = arr.slice(1,7);
// const brr = arr.splice(1,7);
// console.log(brr); // it will slice the array from index 1 to 7 but 7 is not included

// const arr =[1,2,3,4,5,6,7,8,9];
// const arr2 =[`kunal`,`chaure`,19,true];
// const arr3 = arr.concat(arr2); // it will concatinate two arrays
// console.log(arr3);

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(arr.reverse()); // it will reverse the array
// console.log(arr); // it will change the original array
// console.log(arr.sort()); // it will sort the array in ascending order but it will convert the number into string and then sort it
// console.log(arr); // it will change the original array

/*                        part b of array                             */

// const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const arr2 = [10, 11, 12, 13, 14, 15];
// // const arr3 = [arr1, arr2]; // it will create a 2d array
// // console.log(arr3);
// const arr3 = [...arr1, ...arr2]; // it will merge two arrays
// console.log(arr3); // this ... is called spread operator it will spread the array elements

// const names = ['kunal', 'chaure', 'hello', 'world'];
// console .log (typeof names); 
// console.log(names.join('-')); // it will join the array elements with -

// console.log(names.join('_'));
// console.log(names); // it will not change the original array

// console.log(names.includes(`kunal`)); // it will check if the element is present in array or not and return boolean value

// names.sort(); // it will sort the array in ascending order
// names.reverse(); // it will reverse the array
// console.log(names);

// const numbers = [5, 3, 8, 1, 2];
// numbers.sort((a,b) => a- b); // it will sort the array in ascending order not by asscii value by number value
// console.log(numbers);
// numbers.sort((a,b) => b-a); // it will sort the array in descending order not by asscii value by number value
// console.log(numbers);


// const arr = [1, 2,[2,3,4], 8, 9];
// console.log(arr.flat()); // it will flatten the array in level 1
// console.log(arr[2] [1]); // it will access the element of nested array


// const arr = [1,[1,2,3,[1,2,3]], 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(arr[1][3][2]);
// const a = arr.flat();// it will flatten the array in level 1
// const a = arr.flat(2); // it will flatten the array in level 2
// console.log(a);
// console.log(arr)
// console.log(arr.flat(Infinity)); // it will flatten the array in all levels

// const arr = [1, 2, 3, 4, 5, 6, ['1111111111111111'],7, 8, 9];
// console.log(typeof arr[6])
// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// arr. name= 'myArray';
// arr. grade= 'A';
// console.log(arr);

