const removeFromArray = function(arr, ...remove) {
    // Iterate through the array 'arr' and check if it includes the items inside remove with rest value
    return arr.filter(item => remove.includes(item) === false);
};

// Do not edit below this line
module.exports = removeFromArray;
