let scores: number[] = [90, 85, 88]

let fruits: Array<string> = 
['apple', 'banana', 'cherry']

console.log(scores[1]);
console.log(fruits.length);

function calculateAverage(scores:number[]):number{
    let total= scores.reduce((sum,score)=>
        sum+score,0)
    const result=total/scores.length
    return Number(result.toFixed(2))
}

let marks:number[]=[75,90,85]

console.log(`평균 : ${calculateAverage(marks)}`);
