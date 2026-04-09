const { expect } = require('@playwright/test');
const { ensureLoggedIn, handlePopups } = require('../login/session');

class BeneficialOwnerFields48 {
  constructor(page) {
    this.page = page;
  }

  

   async openSiteMapIfNeeded() {
    const treeItem = this.page.locator('[role="treeitem"]').first();
    const hasTree = await treeItem.isVisible({ timeout: 2000 }).catch(() => false);
    if (hasTree) return;
    const button = this.page
      .locator('[data-id="sitemapbutton"], button[aria-label="Site Map"], button[title="Site Map"], button[aria-label="Navigation Pane"]')
      .first();
    if (await button.isVisible({ timeout: 5000 }).catch(() => false)) {
      await button.click({ force: true });
      await this.page.waitForTimeout(1000);
    }
  }
  async navigateAndLogin() {
    await this.page.goto('/', { timeout: 60000 });
    await this.page.waitForLoadState('load', { timeout: 120000 });
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
  }

    async changeArea() {
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
    // await this.openSiteMapIfNeeded();
    const userSpaceButton = this.page.getByRole('button', { name: 'User Space (change area)' });
    await userSpaceButton.waitFor({ state: 'visible', timeout: 10000 });
    await userSpaceButton.click({ timeout: 10000 });

    


  }

    async openDataManagement() {
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
    // await this.openSiteMapIfNeeded();
    await this.page.getByText('Data Management').click();

  }

  async openOtherTab(){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
    await this.page.getByTitle('Other').nth(2).click();
  }
  async openConnectionsAndClickOnRelatedPartiesTab(){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
    await this.page.getByText('Connections').click();
    await this.page.getByRole('link', { name: 'Oleg Kutateladze' }).click();    
  }

   async verifyBeneficialOwnerFieldsEditable(){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);


    // await page.getByRole('textbox', { name: 'Name', exact: true }).click();
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Oleg Kutateladze edit');
  await page.getByRole('textbox', { name: 'Foreign Character Name' }).click();
  await page.getByRole('textbox', { name: 'Foreign Character Name' }).fill('edit');
  await page.getByRole('textbox', { name: 'Given Name(s)', exact: true }).click();
  await page.getByRole('textbox', { name: 'Given Name(s)', exact: true }).fill('Oleg edit');
  await page.getByRole('textbox', { name: 'Surname', exact: true }).click();
  await page.getByRole('textbox', { name: 'Surname', exact: true }).fill('Kutateladze edit');
  await page.locator('div').filter({ hasText: /^Alias Name$/ }).nth(5).click();
  await page.getByRole('textbox', { name: 'Alias Name' }).fill('editable');
  await page.getByRole('textbox', { name: 'Former Given Name(s)' }).click();
  await page.getByRole('textbox', { name: 'Former Given Name(s)' }).fill('editable');
  await page.getByRole('textbox', { name: 'Former Surname' }).click();
  await page.getByRole('textbox', { name: 'Former Surname' }).fill('editable');
  await page.locator('.fui-Input__contentAfter > .___12fm75w').click();
  await page.getByRole('button', { name: '26, September,' }).click();
  await page.getByRole('button', { name: 'Search records for Place of' }).click();
  await page.getByText('Aland Islands').click();
  await page.getByRole('button', { name: 'Search records for Nationality, Lookup field' }).click();
  await page.getByLabel('Dropdown panel').getByText('Aland Islands').click();
  await page.getByRole('combobox', { name: 'Gender' }).click();
  await page.getByRole('option', { name: 'Female' }).click();
  await page.getByRole('button', { name: 'Search records for Occupation' }).click();
  await page.getByRole('button', { name: 'Advanced' }).click();
  await page.locator('div').filter({ hasText: /^Account AssistantAccount Assistant$/ }).nth(4).click();
  await page.locator('div').filter({ hasText: /^Account AssistantAccount Assistant$/ }).nth(4).click();
  await page.getByRole('button', { name: 'Done' }).click();

  }

}

module.exports = { BeneficialOwnerFields48 };

