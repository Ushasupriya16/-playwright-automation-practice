class LoginPage {

  constructor(page) {
    this.page = page;


   this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.flashMessage = page.locator('#flash');
  
  }
 
  async open() {
  await this.page.goto('https://the-internet.herokuapp.com/login');
}

async login(username, password) {

  await this.username.fill(username);

  await this.password.fill(password);

  await this.loginButton.click();
  

}


}

module.exports = LoginPage;