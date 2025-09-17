// Remove duplicates (using Set or filter)


let arr=[1,2,3,4,5,3,4,1]
let unique=arr.filter((val,index)=>arr.indexOf(val)===index)
console.log(unique)


let arr=[1,2,3,4,5,3,4,1]
let unique=new Set(arr)
let newarr=[...unique];
console.log(newarr)


//  Remove even/odd numbers, null, or undefined

let arr = [1, 2, null, 3, undefined, 4, 5, 6, null];
let j=0;
for(let i=0;i<arr.length;i++){
    if(arr[i]!==null&&arr[i]!==undefined&&arr[i]%2!==0){
        arr[j]=arr[i]
        j++
    }
}
arr.length=j
console.log(arr)



let arr = [1, 2, null, 3, undefined, 4, 5, 6, null];
for(let i=arr.length-1;i>0;i--){
    if(arr[i]===null||arr[i]===undefined||arr[i]%2==0){
        arr.splice(i,1)
    }
}
console.log(arr)



// Find second largest/smallest element

let arr = [5, 6, 7, 7, 3, 2, 5, 4, 4, 3];
let max=arr[0]
let sec=arr[1]
for(let i=0;i<arr.length;i++){
    if(arr[i]>max){
        sec=max
        max=arr[i]
    }
    if(arr[i]!==max&&sec<arr[i]){
        sec=arr[i]
    }
}
console.log(max,sec)



// Sum of positives, replace even with 0

let arr = [-5, 6, 7, 7, -3, 2, -5, 4, -4, 3];
let sum=0;
for(let i=0;i<arr.length;i++){
    if(arr[i]>0){
        sum+=arr[i]
    }
    if(arr[i]%2==0){
        arr[i]=0
    }
}
console.log(sum,arr)


// latten nested arrays without flat()

let arr = [5, 6, [7, 7], 3, 2, [[5, 4], 4], 3];
let flatArray=[]

function flatten(a){
    for(let i=0;i<a.length;i++){
        if(a[i].length===undefined){
            flatArray[flatArray.length]=a[i]
        }else{
            flatten(a[i])
        }
    }
}
flatten(arr)
console.log(flatArray)



// Split array into two equal halves

let arr = [1, 2, 3, 4, 5, 6];
let mid=Math.floor(arr.length/2)
let left=[]
let right=[]
for(let i=0;i<arr.length;i++){
    if(i<mid){
        left[left.length]=arr[i]
    }else{
        right[right.length]=arr[i]
    }
}
console.log(left)
console.log(right)



// Reverse a string (e.g., "How Are You" → "woH erA uoY")

let str = "How Are You";
let str1=str.split(" ").map(x=>x.split("").reverse().join("")).join(" ")
console.log(str1)



