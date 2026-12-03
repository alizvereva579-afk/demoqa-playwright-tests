import {test,expect} from '@playwright/test';
import {LoginPage} from '../pages/login.js';
import { generateName, generateEmail, generateLast} from '../utils/generate.js';
test.beforeEach( async ({page}) =>  {
    await page.goto('https://demoqa.com/automation-practice-form');
});

test("Валидные данные",async ({page}) => {
    let robot = new LoginPage(page);
    let firstName = generateName();
    let email = generateEmail(firstName);
    let lastName = generateLast();
    await robot.login(firstName,lastName, email, '9234480337');
    await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');
});

test('радиокнопка',async ({page})=> {
     await page.locator('#gender-radio-2').click();
    await page.locator('#gender-radio-1').click();
    await expect(page.locator('#gender-radio-1')).toBeChecked();
});

test ('Невалидные данные: имя',async ({page}) => {
    let robot = new LoginPage(page);
    await robot.login('', 'Ivanov', 'lmao@gmail.com', '9234480337');
    await expect(page.locator('#example-modal-sizes-title-lg')).not.toBeVisible();
});

test('Невалидный вход', async ({page})=> {
    let robot = new LoginPage(page);
   await robot.login('','','lmao.com','90758585');
await expect(page.locator('#example-modal-sizes-title-lg')).not.toBeVisible();
});