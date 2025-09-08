let num = [2,1,4,3,5,6,7];

function findSum(arr){
    let sum = 0;
    for(let i=0;i<arr.length;i++){
        sum=sum+arr[i];
    }
    return sum;
}
console.log(findSum(num));