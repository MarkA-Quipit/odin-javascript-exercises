const repeatString = function(word, repeat) {

    if(repeat >= 0) {
        let words = "";
        for(let i = 0; i < repeat; i++) {
            words += word;
        }
        return words;
    } else {
        return 'ERROR';
    }
    
};

// Do not edit below this line
module.exports = repeatString;
