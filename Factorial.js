function CalculateFact(n) {
    if (n == 0) return 1;
    return n * CalculateFact(n - 1);
}

console.log("Factorial of 10 is ", CalculateFact(10));