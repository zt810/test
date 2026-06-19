let findMax = function(numbers) {
    let result = -Infinity;
    numbers.forEach(elementInArray => {
        if (elementInArray > result) result = elementInArray;
    });

    return result;
};

console.log(findMax([45, 23, 89, 12, 67]));
console.log(findMax([100, 50, 200]));
console.log(findMax([1, 2, 3]));