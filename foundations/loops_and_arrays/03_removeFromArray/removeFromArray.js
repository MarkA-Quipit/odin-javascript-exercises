const removeFromArray = function(arr, ...remove) {
    // Singular
    // return arr.filter((item) => item !== remove);

    return arr.filter((item) => item !== remove.map(item));
};

// Do not edit below this line
module.exports = removeFromArray;
