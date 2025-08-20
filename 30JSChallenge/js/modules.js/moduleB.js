import { greetFromA } from './moduleA.js';

export function greetFromB(name, depth = 0) {
    console.log(`Hello ${name} from Module B`);
    if (depth < 1 && greetFromA) {
        greetFromA(name, depth + 1);
    }
}