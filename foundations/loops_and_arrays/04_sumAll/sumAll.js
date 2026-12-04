const sumAll = function(first, last) {
    if(first >= 0 && last >= 0){
        let i = 0;
        let sum = 0;
        for(i = first; i <= last; i++){
            sum += i;
        }
        return sum;
    }
    return "ERROR";
};

// Do not edit below this line
module.exports = sumAll;
