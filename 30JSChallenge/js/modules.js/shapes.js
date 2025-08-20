export class Circle {
    constructor(radius) {
        this.radius = radius;
    }

    getArea() {
        return Math.PI * this.radius ** 2;
    }
}

export class Square {
    constructor(side) {
        this.side = side;
    }

    getArea() {
        return this.side ** 2;
    }
}

// 23
import * as circle from './circle.js';
import * as square from './square.js';
export { circle, square };
