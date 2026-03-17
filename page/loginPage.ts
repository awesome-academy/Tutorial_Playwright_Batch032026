export class LoginPage {
    async gotoLoginPage(): Promise<void>{
        console.log ("Loading Login Page")
         

    }
    async login(username: string, password: string) : Promise<void> {
        console.log (`Username: ${username} and password: ${password}`);
            
    }
}