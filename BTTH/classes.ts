interface IUser {
    name: string;
    email: string;
    isAdmin: boolean;
}
class User implements IUser {
    constructor(public name: string, public email: string, public isAdmin: boolean) {}
    getInfo(): string {
        return `User: ${this.name}, Email: ${this.email}, Admin: ${this.isAdmin}`;
    }
}

class Admin extends User {
    deleteUser(user: User): void {
        console.log(`Admin ${this.name} deleted user ${user.name}`);
    }
}
const user1 = new User("Thao", "thao@gmail.com", false);
const user2 = new User("An", "an@gmail.com", false);
const admin = new Admin("Ad1", "admin@gmail.com", true);

user1.getInfo();
admin.getInfo();

const users:User[] = [user1,user2,admin];

users.forEach(user => {
    console.log(user.getInfo());
});

if(!user1.isAdmin) {
   admin.deleteUser(user1);
} else {
   console.log("This user is admin, cannot delete");
}
