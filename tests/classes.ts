//Interface User
interface IUser{
    name: string;
    email: string;
    isAdmin: boolean;
}

//class User implements IUser
class User implements IUser{
constructor(public name: string, public email: string, public isAdmin: boolean)
{
    this.name = name;
    this.email = email;
    this.isAdmin = isAdmin;

}
getInfo():string{
    return `User:${this.name}, Email:${this.email}, isAdmin:${this.isAdmin}`;
}
}

//Class AdminUser kế thừa User
class AdminUser extends User{
constructor (public  name: string, public email: string){
    super (name, email, true);
}
deleteUser (user:User):void{
console.log (`Admin ${this.name} delete user ${user.name}`);
}
}

// Tạo instance
const user1 = new User("Huong", "huong@gmail.com", false);
const admin1 = new AdminUser("Admin Huong", "admin@gmail.com");

// Gọi getInfo()
console.log(user1.getInfo());
console.log(admin1.getInfo());

// Gọi method riêng của Admin
admin1.deleteUser(user1);

// Tạo mảng users
const users: User[] = [
  user1,
  admin1,
  new User("Test User", "test@gmail.com", false)
];

// Duyệt mảng và in info
users.forEach((u) => {
  console.log(u.getInfo());
});
