import { finalization } from "node:process";

function greet(name: string, title?: string): string {
    return title ? `${title} ${name}님!` : `${name}님`
}
console.log(greet('지민'));
console.log(greet('지민', '팀장'));

function order(menu: string, count = 1) {
    return `${menu} ${count}개`
}

console.log(order('커피', 9));

function sum(...nums: number[]): number {
    return nums.reduce((acc, n) => acc + n, 0)
}
console.log(
    sum(1, 2, 3, 4, 5)
);

type Calc = (a: number, b: number) => number

const plus: Calc = (a, b) => a + b
const minus: Calc = (a, b) => a - b

function run(a: number, b: number, fn: Calc): number {
    return fn(a,b)
}
console.log(run(10,3,plus));
console.log(run(10,3,minus));

