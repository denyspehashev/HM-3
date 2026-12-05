var n = 12345;
while (n > 0) {
    var digit = n % 10;
    console.log(digit);
    n = (n - digit) / 10;
}