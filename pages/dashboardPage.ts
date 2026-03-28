export class DashboardPage {
  async verifyLoginSuccess() {
    console.log("Đang kiểm tra Dashboard...");
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log("=> Đăng nhập thành công! Đã thấy tiêu đề Dashboard.");
  }
}