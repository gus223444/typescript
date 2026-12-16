interface User{
    readonly id:number;
    name:string
    age?:number
}

const user1:User={
    id:1,
    name:'alice'
}
const user2:User={
    id:2,
    name:'Bob',
    age:30
}
// user1.id=3

interface Multiply{
    (x:number,y:number):number
}

const Multiply:Multiply=(a,b)=>a*b

console.log(Multiply(4,6));
