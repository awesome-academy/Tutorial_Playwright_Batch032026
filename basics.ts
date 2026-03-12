//Variable declaration

let age: number = 15;
let isActive: boolean = true;

const roles: Array<string> = ["user", "admin"];

const user: { name: string; email: string; isAdmin: boolean } = {
  name: "ThaoHP",
  email: "hoang.phuong.thao@sun-asterisk.com",
  isAdmin: true,
};

console.log(
  `User: ${user.name} (email: ${user.email}), Roles: ${roles.join(", ")}, Active: ${isActive}`
);

// advance
const checkAge = (age: number): void =>
  console.log(age >= 18 ? "Adult" : "Under 18");

checkAge(age);