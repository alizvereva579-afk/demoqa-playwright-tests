 export class LoginPage {
    constructor (page) {
       this.firstName = page.locator('#firstName');
       this.lastName = page.locator('#lastName');
       this.email = page.locator('#userEmail');
       this.number = page.locator('#userNumber');
       this.gender = page.locator('#gender-radio-2');
        this.button = page.locator('#submit');
    }
    async login(first,last,email,numb) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.email.fill(email);
    await this.number.fill(numb);
    await this.gender.click();
    await this.button.click();
    }
 }