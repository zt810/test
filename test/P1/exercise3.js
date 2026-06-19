let checkGrade = function(score) {
    if (score < 0) return 'error';
    if (score >= 80) return 'A';
    else if (score < 80 && score >= 70) return 'B';
    else if (score < 70 && score >= 60) return 'C';
    else return 'F';
};

// test
console.log(checkGrade(85)); // A
console.log(checkGrade(75)); // B
console.log(checkGrade(65)); // C
console.log(checkGrade(55)); // F