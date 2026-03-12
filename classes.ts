// Interface
interface IUser {
  name: string;
  email: string;
  isAdmin: boolean;
}

// Class User implements IUser
class User implements IUser {
  constructor(
    public name: string,
    public email: string,
    public isAdmin: boolean
  ) {}

  getInfo(): string {
    return `User: ${this.name}, Email: ${this.email}, Admin: ${this.isAdmin}`;
  }
}

// Class AdminUser ke thua User
class AdminUser extends User {
  constructor(name: string, email: string) {
    super(name, email, true); 
  }

  deleteUser(user: User): void {
    console.log(`Admin ${this.name} deleted user ${user.name}`);
  }
}

// Create instance & call getInfo()
const user1 = new User("Thaouser1", "hoang.phuong.thao@sun-asterisk.com", false);
const admin1 = new AdminUser("Thaoadmin", "hoang.phuong.thao+2@sun-asterisk.com");

console.log(user1.getInfo());
console.log(admin1.getInfo());

// Create an array of users including User and AdminUser
const users: User[] = [
  user1,
  admin1,
  new User("thaouser2", "hoang.phuong.thao+3@sun-asterisk.com", false),
];

// 6️⃣ Print info
users.forEach((user) => {
  console.log(user.getInfo());
});

// Call method
admin1.deleteUser(user1);

// run ts bang lenh : npx tsc classes.ts
//node classes.js