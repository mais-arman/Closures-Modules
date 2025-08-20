// 11
import { add } from './math.js';
console.log("5 + 7 =", add(5, 7));

// 12
import { sum, multiply, divide } from './utils.js';
console.log("Sum 5 + 3 =", sum(5, 3));
console.log("Multiply 4 * 2 =", multiply(4, 2));
console.log("Divide 10 / 2 =", divide(10, 2));

// 13
import greet from './greet.js';
console.log(greet("Mais"));

// 14
import { book } from './book.js';
console.log("Title:", book.title);
console.log("Author:", book.author);
console.log("Price:", book.price);

// 15
import { PI } from './constants.js';
function circumference(radius) {
    return 2 * PI * radius;
}
const radius = 5;
console.log(circumference(radius));

// 16
document.body.addEventListener("click", () => {
    import('./helper.js').then(module => {
        module.sayHello("Mais");
        module.sayBye("Mais");
    }).catch(err => console.error(err));
});

// 17
import { Circle, Square } from './shapes.js';

const circle1 = new Circle(5);
const square1 = new Square(7);
console.log(`Circle area: ${circle1.getArea().toFixed(2)}`);
console.log(`Square area: ${square1.getArea().toFixed(2)}`);

// 18
import { addCalculator, subtractCalculator, multiplyCalculator, divideCalculator } from './calculator.js';
console.log("5 + 3 =", addCalculator(5, 3));
console.log("10 - 4 =", subtractCalculator(10, 4));
console.log("6 * 7 =", multiplyCalculator(6, 7));
console.log("20 / 5 =", divideCalculator(20, 5));

// 19
import { students } from './students.js';
import { printStudentInfo } from './utils.js';
students.forEach(student => printStudentInfo(student));

// 20
import { mathMethods } from './mathMethods.js';
console.log("5 + 3 =", mathMethods.addMethod(5, 3));
console.log("10 - 4 =", mathMethods.subtractMethod(10, 4));
console.log("6 * 7 =", mathMethods.multiplyMethod(6, 7));
console.log("20 / 5 =", mathMethods.divideMethod(20, 5));

// 21
import { increment, getCounter } from './counter.js';
console.log("Initial counter:", getCounter()); 
console.log("After increment:", increment()); 
console.log("After increment:", increment());  
console.log("Final counter value:", getCounter());  

// 22

// CommonJS (Node.js environment)
/**const mathCJS = require('./mathCommon.js');
console.log("CommonJS Add:", mathCJS.addCommon(5, 3));
console.log("CommonJS Multiply:", mathCJS.multiplyCommon(4, 2));**/

// ES6 Module
import { addES6, multiplyES6 } from './mathES6.js';
console.log("ES6 Add:", addES6(5, 3));
console.log("ES6 Multiply:", multiplyES6(4, 2));

// 23
import { circle, square } from './shapes.js';
console.log("Circle area (r=5):", circle.area(5).toFixed(2));
console.log("Circle circumference (r=5):", circle.circumference(5).toFixed(2));
console.log("Square area (side=4):", square.area(4));
console.log("Square perimeter (side=4):", square.perimeter(4));

// 24
const greetBtn = document.getElementById("greetBtn");
const byeBtn = document.getElementById("byeBtn");

greetBtn.addEventListener("click", async () => {
    const module = await import('./lazyModule.js'); 
    alert(module.greet("Mais"));
});

byeBtn.addEventListener("click", async () => {
    const module = await import('./lazyModule.js'); 
    alert(module.bye("Mais"));
});

// 25
import { greetFromA } from './moduleA.js';
import { greetFromB } from './moduleB.js';
greetFromA("Mais moduleA");
greetFromB("Mais moduleB");

// 26
import greeting, { goodBye, welcome } from './greetings.js';
console.log(greeting("Mais"));       
console.log(goodBye("Mais"));     
console.log(welcome("Mais"));    

// 27
import { config } from './config.js';
console.log("API URL:", config.url);
console.log("Timeout:", config.timeout, "ms");
console.log("Retry Count:", config.retryCount);

function fetchData() {
    console.log(`Fetching data from ${config.url} with timeout ${config.timeout}ms..`);
    fetch(config.url)
        .then(response => response.json())
        .then(data => console.log("Data fetched:", data.slice(0, 3))) 
        .catch(err => console.error("Error fetching data:", err));
}
fetchData();

// 28
import { fetchUserData } from './api.js';
async function displayUser(userId) {
    try {
        const user = await fetchUserData(userId);
        console.log("User data:", user);
    } catch (error) {
        console.log("Error fetching user:", error);
    }
}
displayUser(1);

// 29
import { addOperations as sumOperations, subtractOperations as differenceOperations, multiplyOperations, divideOperations } from './mathOperations.js';
console.log("5 + 3 =", sumOperations(5, 3));          
console.log("10 - 4 =", differenceOperations(10, 4));  
console.log("6 * 7 =", multiplyOperations(6, 7));
console.log("20 / 5 =", divideOperations(20, 5));

// 30
import { captureInput } from './input.js';

captureInput("username", (value) => {
    console.log("User input:", value);
});
