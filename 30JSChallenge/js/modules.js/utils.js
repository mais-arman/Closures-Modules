// 12
export function sum(a, b) {
    return a + b;
}

export function multiply(a, b) {
    return a * b;
}

export function divide(a, b) {
    if (b === 0) {
        throw new Error("Can not divide into 0");
    }
    return a / b;
}

// 18
export function calculateAverage(grades) {
    const sum = grades.reduce((a, b) => a + b, 0);
    return sum / grades.length;
}

export function printStudentInfo(student) {
    const avg = calculateAverage(student.grades);
    console.log(`Name: ${student.name}, Grades: ${student.grades.join(", ")}, Average: ${avg.toFixed(2)}`);
}
