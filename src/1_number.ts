let age: number = 25
let pi: number = 3.14
let hex: number = 0xff

console.log(age, pi, hex)


function calculate(radius: number): number {
    return Math.PI * radius * radius
}

let radius: number = 5


console.log(`Area: ${calculate(radius)}`)


function circleArea(radius: number): number {
    if (radius < 0) {
        throw new Error("반지름은 0보다 커야 한다")
    }

    return Math.PI * radius * radius
}

let radius2: number = -3


console.log(`Area: ${circleArea(radius2)}`)