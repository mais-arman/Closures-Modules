export function addOperations(a, b) {
    return a + b;
}

export function subtractOperations(a, b) {
    return a - b;
}

export function multiplyOperations(a, b) {
    return a * b;
}

export function divideOperations(a, b) {
    if (b === 0) throw new Error("Can not divide into 0");
    return a / b;
}
