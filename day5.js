//Destructuring
// we can Destructuring for the arrays and objects
/*
let arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

let ob1 = {
  name1: "Sampath",
  ag1: 19,
  details: {
    Cgpa: 8.7,
    branch: "CSE",
  },
};

let [ele1, ele2, ele3] = arr1;

console.log(ele1);
console.log(ele2);
console.log(ele3);

let {
  name1: Username,
  ag1,
  city = "Nellore",
  details: { Cgpa, branch },
} = ob1;
console.log(Username);
console.log(ag1);
console.log(city);
console.log(Cgpa);
console.log(branch);

//task on arr
let prac = [1, 2, 3, 4, 5, 6];
let [num1, num2, num3, num4, num5, num6] = prac;
console.log(num1);
console.log(num2);
console.log(num3);
console.log(num4);
console.log(num5);
console.log(num6);

let pracobj = {
  pname: "Sampath",
  age: 19,
  pracdetails: {
    praccity: "Nellore",
    pracbranch: "CSE",
  },
};
let {
  pname,
  age,
  pracdetails: { praccity, pracbranch },
} = pracobj;
console.log(pname);
console.log(age);
console.log(praccity);
console.log(pracbranch);

// spread
//arrays
let arr2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 0];
console.log("Spread operator ", ...arr2);
console.log(Math.max(...arr2));

let origarr1 = [1, 3, 5, 7, 9];
let origarr2 = ["Sampath", "Venkata", "Kumar"];

let combined = origarr1.concat(origarr2);
console.log(...combined);

// objects
let object2 = {
  name2: "Sampath",
  age2: 19,
};
console.log(object2);

let stored = { ...object2 };
console.log(stored);

//Rest Operators

let arr3 = [1, 2, 3, 4, 5, 6, 7, 8];

let [number1, Number2, Number3, Number4, ...remaing] = arr3;

console.log(remaing);

let object3 = {
  name3: "Sampath",
  age3: 19,
  city3: "Nellore",
};
let { name3, age3, ...all } = object3;

console.log(all);
*/
// practice Destructuring, Spread Operator, and Rest Operator

let fruits = ["Apple", "Banana", "Mango"];

let [fruit1, fruit2, fruit3] = fruits;

console.log(fruit1);
console.log(fruit2);
console.log(fruit3);

// q) Store the first mark in one variable and the remaining marks in another variable using the rest operator.
//ans
let marks = [90, 85, 78, 95];
let [mark1, ...remainingmarks] = marks;

console.log("Marks 1=> " + mark1);
console.log("remaining => ", ...remainingmarks);

//another
let employee = {
  id: 101,
  branch: "Web developer",
  detailsa: {
    city: "Nellore",
    salary: 50000,
  },
};

let {
  id,
  detailsa: { city, salary },
  ...abcs
} = employee;
console.log(id);
console.log(city);
console.log(salary);
console.log(abcs);

//Dom
/* h1 ,p ,i, and h2 are element node
text inside the tags are call text nodes
*/
// by id
// const title = document.getElementById("title"); // document is an object
// console.log(title); // to acces the text inside the html use this
// console.log(title.textContent);

// by class name
// const liitems = document.getElementsByClassName("item");
// console.log(liitems);

// let lisarr = Array.from(liitems);
// lisarr.map((items) => {
//   console.log(items.textContent);
// });

// by tagname
const p = document.getElementsByTagName("p");
console.log(p);

const title = document.querySelector("#title");
console.log(title);
