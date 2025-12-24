

function my_array_uniq(param_1) {
    let result = [];
    let index = 0;

    while (index < param_1.length) {
        if (!result.includes(param_1[index])) {
            result.push(param_1[index]);
        }
        index++;
    }

    return result;
}


// console.log(my_array_uniq([1, 1, 2]));     
// console.log(my_array_uniq([]));   
// console.log(my_array_uniq([1, 1, 1, 2, 3, 4, 1]));  