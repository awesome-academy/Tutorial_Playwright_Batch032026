// 1. Regular function to calculate sum
function sum(a: number, b: number): number {
  return a + b;
}

// 2. Arrow function to calculate product (multiply)
const multiply = (a: number, b: number): number => a * b;

// 3. Function with a default parameter
function greet(name: string, role: string = "Guest"): void {
  console.log(`Hello ${name}, your role is ${role}`);
}

// 4. Advanced: Async function with Promise and setTimeout
async function delayPrint(msg: string, time: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(msg);
      resolve();
    }, time);
  });
}

// --- Testing the functions ---
console.log("Sum:", sum(5, 10));             // Output: 15
console.log("Multiply:", multiply(4, 3));     // Output: 12

greet("Alice", "Admin");                     // Output: Hello Alice, your role is Admin
greet("Bob");                                // Output: Hello Bob, your role is Guest (default)

delayPrint("This message appeared after 2 seconds", 2000).then(() => {
  console.log("Done printing!");
});