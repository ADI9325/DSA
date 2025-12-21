// print 1 to n using recurstion

// function print1toN(num: number): void {
//     //base condition
//     if(num === 0) return;
//     print1toN(num-1);
//     console.log(num);
// }

// console.log(print1toN(10))

// sum of n to 1 using recursion
function sum1toN(num:number): number{
    //base condition
    if(num===0)return 0;
    return num+(sum1toN(num-1));
}

console.log(sum1toN(5))