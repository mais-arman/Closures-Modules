export const mathMethods = {
    addMethod: (a, b) => a + b,
    subtractMethod: (a, b) => a - b,
    multiplyMethod: (a, b) => a * b,
    divideMethod: (a, b) => {
        if (b === 0) throw new Error("Can not divide into 0");
        return a / b;
    }
};
