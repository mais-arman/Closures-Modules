import { greetFromB } from './moduleB.js';

export function greetFromA(name, depth = 0) {
    console.log(`Hello ${name} from Module A`);
    if (depth < 1 && greetFromB) {
        greetFromB(name, depth + 1);
    }
}