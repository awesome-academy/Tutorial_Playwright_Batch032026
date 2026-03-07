// Function
function sum(a: number, b: number): number {
    return a + b;
}
// Arrow Function
const multiply = (a: number, b: number): number => a * b;

// Greet 
function greet(name: string, role: string = "Guest"): string {
    return `Hello ${name}, your role is ${role}.`;
}
//delayPrint function
async function delayPrint(msg: string, time: number): Promise<void> {
    await new Promise(resolve => {
        setTimeout(() => {
            console.log(msg);
            resolve(msg);
        }, time);
    });
}
// Test
console.log("Sum:", sum(1,1));
console.log("Multiply:", multiply(2,2));
greet("An");
greet("Thao", "Admin");

delayPrint("Start run delayPrint function after 2 seconds", 2000);