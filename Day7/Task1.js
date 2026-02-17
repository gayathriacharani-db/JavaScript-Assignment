var colours = ["Red", "Blue", "Green", "Yellow", "Pink"];

// Find colour starting with "G"
var result = colours.find(function(colour) {
    return colour.startsWith("G");
});

console.log(result);

//fliter
var result = colours.filter(function(colour) {
    return colour.length > 4;
});

console.log(result);

//sort
colours.sort();
console.log(colours);

//reverse
colours.reverse();
console.log(colours);