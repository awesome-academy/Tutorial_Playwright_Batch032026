// 1. Arrow function Sum
const sum = (a: number, b: number): number => a + b;

// 2. Arrow function multiply
const multiply = (a: number, b: number): number => a * b;

// 3. Function greet
function greet(name: string, role: string = "Guest"): void {
  console.log(`Hello ${name}, your role is ${role}`);
}

// 4. Async function delayPrint
async function delayPrint(msg: string, time: number): Promise<void> {
  await new Promise<void>((resolve) => {
    setTimeout(() => {
      console.log(msg);
      resolve();
    }, time);
  });
}


// ex
console.log(sum(10, 3));        
console.log(multiply(6, 5));   
greet("ThaoHP");                 
delayPrint("Printed after 2s", 2000);