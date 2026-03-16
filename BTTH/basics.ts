interface UserProfile {
    username: string;
    email: string;
    isActive: boolean;
    roles: string[]
    user: { name: string; email: string; isAdmin: boolean }
}
const user: UserProfile = { 
    username: "Thao", 
    email: "thaoth@gmail.com", 
    isActive: true,
    roles: ["Admin", "User"],
    user: { name: "Thao", email: "thaoth@gmail.com", isAdmin: true }
};

// Print user info
console.log(`User: ${user.username} (email: ${user.email}), Roles: [${user.roles.join(", ")}], Active: ${user.isActive}`);

// Function check age
let age: number = 30;
function checkAge(age : number): void {
    if (age >= 18) {
        console.log("Adult");
    } else {
        console.log("Under 18");
    }
};
checkAge(age);

