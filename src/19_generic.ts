const isEqual = <T>(a: T, b: T): boolean => {
    return a === b
}

console.log(isEqual<number>(5, 5));
console.log(isEqual<string>('a', 'a'));
console.log(isEqual<string>('a', '5'));



const getFirstElement = <T>(arr: T[]): T => {
    return arr[0]
}

const firstNum = getFirstElement([10, 20, 30])
const firstStr = getFirstElement(['hello', 'world', 'type'])

console.log(firstNum);
console.log(firstStr);



const getProperty = <T, K extends keyof T>
    (obj: T, key: K): T[K] => {
    return obj[key]
}

const user = {
    name: 'Alice',
    age: 30
}
const name=getProperty(user,'name')
const age=getProperty(user,'age')

console.log(age);
