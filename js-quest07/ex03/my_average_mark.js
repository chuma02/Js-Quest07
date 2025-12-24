function my_average_mark(param_1) {
    if (param_1.length === 0) {
        return 0.0;
    }

    let sum = 0;
    let index = 0;

    while (index < param_1.length) {
        sum += param_1[index]["integer"];
        index++;
    }

    let average = sum / param_1.length;
    return parseFloat(average.toFixed(1));
}

// Uncomment to test locally:

// console.log(my_average_mark([
//     {"string": "John", "integer": 7},
//     {"string": "Margot", "integer": 8},
//     {"string": "Jules", "integer": 4},
//     {"string": "Marco", "integer": 19}
// ])); // Output: 9.5

// console.log(my_average_mark([])); // Output: 0.0
