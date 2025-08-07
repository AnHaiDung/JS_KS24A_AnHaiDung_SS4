let num:number[] = [1,2,3,4,5,6,7,8,9];
let sum: number=0;
for(const number of num){
    sum += number;
}
let avg:number = sum/num.length;
console.log(`diem trung binh: ${avg}`);