import { greet } from '../src/utils/greet.js';

const result = greet('test');
console.log(result === 'Hello, test!' ? 'PASS: greet' : 'FAIL: greet');
