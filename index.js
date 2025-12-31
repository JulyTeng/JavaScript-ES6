//作业1. Let, Const 和 Var
// 任务: 将以下代码重写为使用 let 和 const 代替 var。解释为什么在每种情况下 let 或 const 更合适。
var name="Alice";
if (true) {
    var name="Bob";
    console.log(name); // 输出 "Bob"
}

console.log(name);//输出"Bob"

// 解释原因：使用 var 声明的变量具有“作用域提升”特性，并且它不受花括号 { }（如 if、for 等）的限制。
// 这意味着在上面的代码中，第二次声明的 name 变量实际上覆盖了第一次声明的 name 变量，导致在两个 console.log 语句中都输出 "Bob"。
// 使用 let 可以限制变量的作用域在块级作用域内，从而避免这种覆盖问题。下面是使用 let 重写的代码：

var name="Alice";
if (true) {
    let name="Bob";
    console.log(name); // 输出 "Bob"
}

console.log(name);//输出"Alice"

// 作业2. 箭头函数 (Arrow Functions)
// 任务: 将以下函数转换为箭头函数。然后解释箭头函数如何与常规函数不同地处理 this 关键字。

function add(a, b) {
    return a + b;
}

console.log(add(2,3));// 输出 5

const add1 = (a, b) => a + b;
console.log(add1(2,3));// 输出 5

// 解释原因：箭头函数与常规函数在处理 this 关键字时有显著不同。常规函数的 this 取决于函数调用的上下文，而箭头函数没有自己的 this。
// 相反，箭头函数会捕获其定义时的上下文中的 this 值。这意味着在箭头函数内部使用 this 时，它引用的是外部作用域的 this，而不是函数本身的 this。
// 这种行为使得箭头函数在处理回调函数时特别有用，因为它们可以避免常规函数中常见的 this 绑定问题。   

// 作业3: 模板字面量 (Template Literals)
// 任务: 使用模板字面量重写以下字符串拼接代码。在字符串中添加一个新行。

var greeting = "Hello, " + name + "! Welcome to the course.";
console.log(greeting);// 输出 "Hello, Minjun! welcome to the course."

const greeting1 = `Hello, ${name}! Welcome to the course.`;
console.log(greeting1);// 输出 "Hello, Minjun! welcome to the course."

// 作业4.解构赋值 (Destructuring)

// 任务: 使用解构赋值从 person 对象中提取 name 和 age 属性。然后编写一个函数，在参数列表中解构对象的属性。
const person = {
    name1: "Alice",
    age: 25,
    city: "Sydney"
};

const { name1, age, city } = person;
console.log(name1); // 输出 "Alice"
console.log(age);  // 输出 25   
console.log(city); // 输出 "Sydney"

// 作业5. 默认参数（Default Parameters）

// 任务：编写一个计算机行面积的函数。如果没有提供高度，假设它是一个正方形。使用默认参数为高度设置默认值。

function calculateArea(width, height=width) {
    return width * height;
}

console.log(calculateArea(5, 10)); // 输出 50
console.log(calculateArea(5));     // 输出 25

// 作业6. Rest/Spread 运算符

// 任务: 使用 Rest 运算符创建一个函数，能够将任意数量的参数相加。然后使用 Spread 运算符合并两个数组。

function sum(a,b) {
    return a + b;
}

function addAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(addAll(1, 2, 3, 4)); // 输出 10 

let arr1 = [1, 2];
let arr2 = [3, 4];

let mergedArray = [...arr1, ...arr2];
console.log(mergedArray); // 输出 [1, 2, 3, 4]

