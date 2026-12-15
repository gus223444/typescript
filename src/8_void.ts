const greetUser=(name:string):void=>{
    console.log(name)
}

greetUser('Alice')

const printFruits=(fruits:string[]):void=>{
    fruits.forEach((f)=>{
        console.log(`🍎 ${f}`)
    })
}



printFruits(["사과", "바나나", "오렌지"])