const removeFromArray = function(arr, ...remove) {
    return arr.filter(item => remove.includes(item) === false);
};

// Do not edit below this line
module.exports = removeFromArray;
