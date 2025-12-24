
function my_map_mult_two(param_1) {
    let result = [];
    let index = 0;

    while (index < param_1.length) {
        result.push(param_1[index] * 2);
        index++;
    }

    return result;
}

// Uncomment to test locally:
// console.log(my_map_mult_two([1, 2, 3, 4, 5])); // [2, 4, 6, 8, 10]
// console.log(my_map_mult_two([])); // []