export function addCalculator(a, b) {
    return a + b;
}

export function subtractCalculator(a, b) {
    return a - b;
}

export function multiplyCalculator(a, b) {
    return a * b;
}

export function divideCalculator(a, b) {
    if (b === 0) {
        throw new Error("Can not divide into 0");
    }
    return a / b;
}
