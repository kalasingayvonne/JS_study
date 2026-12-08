let arr=[1,2,3,"four","five",false]

console.log(arr[3]) //four
console.log(arr.at(0)) //1
console.log(arr.at(-1)) //false

console.log(arr) //6 [ 1, 2, 3, 'four', 'five', false ]
console.log(arr.length) //6

console.log(arr.slice(3,5)) //2,["four","five"]

console.log(arr.includes("six"))
console.log(arr.includes(1))

console.log(arr.reverse())

arr.push(7,8)
console.log(arr)

arr.unshift("mango","apple")
console.log(arr)

arr.pop()
console.log(arr)

arr.shift()
console.log(arr)


arr.splice(1,2)
console.log(arr);

arr.splice(4,2,"100","200")
console.log(arr);


arr.splice(2,0,true,false)
console.log(arr);

let nested = [1,2,[3,4,5],6]
console.log(nested[2][1]) //4






