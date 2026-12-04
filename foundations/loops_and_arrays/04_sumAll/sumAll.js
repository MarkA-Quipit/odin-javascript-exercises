const sumAll = function(first, last) {
    // Check for conditionals
    if(first >= 0 && last >= 0 && Number.isInteger(first) === true && Number.isInteger(last) === true ){
        // Exchanging position to accommodate large number first
        if(first > last){
            let copy = first;
            first = last;
            last = copy;
        }
        let i = 0;
        let sum = 0;
        for(i = first; i <= last; i++){
            sum += i;
        }
        return sum;
    }
    return 'ERROR';
};

// Do not edit below this line
module.exports = sumAll;
