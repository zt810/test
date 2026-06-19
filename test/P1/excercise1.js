let calculateDiscount = function(price, discountPercent) {
    if (price < 0 || discountPercent > 100 || discountPercent < 0) return "error";
    return price - price*(discountPercent/100);
};

// test
console.log(calculateDiscount(100, 20)); // 80
console.log(calculateDiscount(500, 10)); // 450
console.log(calculateDiscount(1000, 5)); // 950