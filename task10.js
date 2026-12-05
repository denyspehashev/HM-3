var arr = [];

while (true) {
    var value = prompt("Введіть число:");

    if (value === null || value === "" || isNaN(value)) {
        break;
    }
    arr[arr.length] = +value;
}
var sum = 0;
for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
}
console.log(sum);var arr = [];
while (true) {
    var value = prompt("Введіть число:");

    if (value === null || value === "" || isNaN(value)) {
        break;
    }

    arr[arr.length] = +value;
}
var sum = 0;
for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
}
console.log(sum);