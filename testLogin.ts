import { LoginPage } from "./page/loginPage";
import { DashboardPage } from "./page/dashboardPage";

async function testLogin(): Promise<void> {

  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();

  await loginPage.gotoLoginPage();
  await loginPage.login("HPtest", "Test@123456");
  await dashboardPage.verifyLoginSuccess();

}

testLogin();