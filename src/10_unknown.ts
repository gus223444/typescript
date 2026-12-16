const processInput=(value:unknown):void=>{
if(typeof value==='string'){
    console.log(`String : ${value.toUpperCase()}`);
}else if(typeof value==='number'){
    console.log(`Number : ${value.toFixed(2)}`);
}else console.log(`Unknown : ${value}`);

}

processInput('hello')
processInput(123.535)
processInput(true)

const handle=(value:unknown):void=>{
if(Array.isArray(value)){
    console.log(`배열의 길이 : ${value.length}`);
}else {
    console.log('배열이 아닙니다.');
    
}
}
handle([1,2,3,4])
handle('hello')

let value:unknown ='Typescript'

// value=20

console.log((value as string).toUpperCase());