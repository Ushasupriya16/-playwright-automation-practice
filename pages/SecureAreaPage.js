class SecureAreaPage{

constructor(page){
    this.page = page;

    this.secureAreaHeading= page.getByRole('heading', { name: 'Secure Area' });
    this.successMessage = page.locator('#flash');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });

}

async logout(){
    await this.logoutLink.click();
}
}

module.exports = SecureAreaPage;