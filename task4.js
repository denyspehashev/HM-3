var a = 5;
var b = 5;
var c = 9;
var d = 5;
if (a !== b && a !== c) {
    console.log(1);
} else if (b !== a && b !== c) {
    console.log(2);
} else if (c !== a && c !== b) {
    console.log(3);
} else {
    console.log(4);
}