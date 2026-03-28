export class LoginPage {
  async gotoLoginPage() {
    console.log("Đang điều hướng tới trang Login...");
    // Giả lập đợi 1 giây
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  async login(username: string, password: string) {
    console.log(`Đang nhập user: ${username} và pass: ${password}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log("Click nút Login!");
  }
}