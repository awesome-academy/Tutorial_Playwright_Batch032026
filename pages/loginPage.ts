import {Page} from '@playwright/test';
export class LoginPage {

    async gotoLoginPage(): Promise<void> {
        console.log("Điều hướng tới trang Login");
    }

    async login(username: string, password: string): Promise<void> {
        console.log(`Enter username: ${username}`);
        console.log(`Enter password: ${password}`);
        console.log("Click login button");
    }
}