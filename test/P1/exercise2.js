let sumArray = function(arr) {
    let sum = 0;
    arr.forEach(each => sum += each);
    return sum;
};

// test
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(sumArray([10, 20, 30])); // 60
console.log(sumArray([5])); // 5