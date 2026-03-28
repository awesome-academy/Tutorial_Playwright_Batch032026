// 1. Tạo Interface IUser
interface IUser {
  name: string;
  email: string;
  isAdmin: boolean;
}

// 2. Tạo class User triển khai (implements) IUser
class User implements IUser {
  constructor(name: string, email: string, isAdmin: boolean) {
    this.name = name;
    this.email = email;
    this.isAdmin = isAdmin;
  }

  getInfo(): string {
    return `User: ${this.name}, Email: ${this.email}, Admin: ${this.isAdmin}`;
  }
}

// 3. Nâng cao: Tạo class AdminUser kế thừa (extends) từ User
class AdminUser extends User {
  constructor(name: string, email: string) {    
    super(name, email, true); // Gọi constructor của class cha (User)
  }

  deleteUser(user: User): void {
    console.log(`Admin ${this.name} is deleting user: ${user.name}`);
  }
}

// --- Thực thi và Kiểm tra ---
const member = new User("Alice", "alice@gmail.com", false);
const admin = new AdminUser("Bob", "admin@system.com");
const users: User[] = [member, admin];

console.log("--- User List ---");
users.forEach((i) => {
  console.log(i.getInfo());
});

admin.deleteUser(member); // Gọi method riêng của Admin