let data: any = 'Hello'
data = 42
data: true


const printData = (value: any): void => {
}
console.log('hello typescript');
console.log(7553);
console.log('true');

const user: any = { name: 'Tom' }

// console.log(user.age.toFixed(2));



const handleValue = (value: any) => {
    console.log(value.toFixed?.(2))
}

const handleSafeValue = (value: unknown) => {

    if (typeof value == 'number') {
        console.log(value.toFixed(2))
    } else {

        console.log('숫자가 아닙니다.')
    }

}

handleValue(3)
handleSafeValue('21')