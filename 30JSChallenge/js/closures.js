// 1. Closure Example with Counter
function maisCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}
const counter = maisCounter();
console.log("Counter:", counter(), counter(), counter());

// 2. Simple Closure with Private Variable
function createSafe() {
    let password = "default"; 

    return {
        getPassword: () => password, 
        setPassword: (newPass) => { password = newPass; }
    };
}
const maisSafe = createSafe();
console.log(maisSafe.getPassword()); 
maisSafe.setPassword("12345");
console.log(maisSafe.getPassword()); 

// 3. Use Closure to Create a Function That Adds a Number
function createAdder(num) {
    return function (x) {
        return x + num;
    };
}
const add = createAdder(2);
console.log(add(10), add(1));

// 4. Callback with Closure
function delayedGreeting(message, delay) {
    setTimeout(() => console.log(message), delay);
}
delayedGreeting("message after 1s", 1000);

// 5. Function with Closure Storing Values
function valueStore() {
    let values = [];
    return function (newValue) {
        if (newValue !== undefined) values.push(newValue);
        return values;
    };
}
const store = valueStore();
console.log(store(10));
console.log(store());

// 6. Using Closure for Memoization (Fibonacci)
function fibonacciMemo() {
    let memo = {};
    return function fib(n) {
        if (n < 2) return n;
        if (memo[n]) return memo[n];
        memo[n] = fib(n - 1) + fib(n - 2);
        return memo[n];
    };
}
const fib = fibonacciMemo();
console.log("Fib(5):", fib(5));

// 7. Create a Closure for User Authentication
function authenticate(password) {
    return function (input) {
        return input === password;
    };
}
const checkPassword = authenticate("12345");
console.log(checkPassword("12345"), checkPassword("00000"));

// 8. Closure for Setting Multiple Properties
function createPerson(name, age) {
    return {
        getName: () => name,
        getAge: () => age,
        setName: (newName) => { name = newName; },
        setAge: (newAge) => { age = newAge; }
    };
}
const person = createPerson("Mais", 21);
console.log(person.getName());
person.setName("Meso");
console.log(person.getName());

// 9. Closure for Counting Function Calls
function callCounter(fun) {
    let count = 0;
    return function (...args) {
        count++;
        console.log(`Called ${count} times`);
        return fun(...args);
    };
}
function greet(name) {
    return `Hello, ${name}`;
}
const countedGreet = callCounter(greet);
console.log(countedGreet("Mais"));

// 10. Closure for Event Handlers
function buttonClickHandler() {
    let count = 0;
    return function () {
        count++;
        console.log(`Button clicked ${count} times`);
    };
}
const handler = buttonClickHandler();
handler();
handler();
