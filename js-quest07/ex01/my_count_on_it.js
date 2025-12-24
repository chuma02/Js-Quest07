function my_count_on_it(string_Array){
    let result = []
    let index = 0;
    while (index < string_Array.length){
        result.push(string_Array[index].length)
        index++;
    }
    return result;
}


// console.log(my_count_on_it(["This", "is", "the", "way"]));      
// console.log(my_count_on_it(["aBc", "AbcE Fgef1"]));      
// console.log(my_count_on_it(["aBc"]));               