import { LoginPage } from "./pages/loginPage";
import { DashboardPage } from "./pages/dashboardPage";

async function testLogin() {
  // Tạo instance cho các page
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();

  console.log("--- Bắt đầu kịch bản test ---");

  // PHẢI có await vì các method này là async
  await loginPage.gotoLoginPage();
  await loginPage.login("admin", "123456");
  await dashboardPage.verifyLoginSuccess();

  console.log("--- Kết thúc kịch bản test ---");
}

// Gọi hàm để chạy test
testLogin();