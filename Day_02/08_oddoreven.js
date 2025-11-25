/*Assignment Requirements:
1. Create a function named `isOddOrEven` that takes a number as a parameter
2. Declare and initialize the variable
3. Use a conditional statement to check if the number is divisible by 2
4. Call the function and print the result
Hints to Solve:
Use an operator that checks divisibility by 2 for evenness, and apply a conditional statement to return "Even"
or "Odd".
Expected Outcome:
Upon completion, you should be able to:
- Understand the functioning of different operators and conditional statements in javascript  */
function isOddOrEven(number) {
    if (number%2===0) {
        return "even";
    } else {
        return "Odd";
        
    }
    
}
console.log(isOddOrEven(10));
console.log(isOddOrEven(5));
console.log(isOddOrEven(4));
console.log(isOddOrEven(9));
console.log(isOddOrEven(2));




