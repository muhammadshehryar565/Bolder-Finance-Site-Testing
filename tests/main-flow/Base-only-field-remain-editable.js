const { expect } = require('@playwright/test');
const { ensureLoggedIn, handlePopups } = require('../login/session');

class BaseOnlyFieldRemainEditable {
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
    await this.page.getByRole('button', { name: 'User Space (change area)' }).click();

    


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
  async relatedPartiesTab(){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
   
    await this.page.getByRole('treeitem', { name: 'Related Parties', exact: true }).first().click();
  }

  async openRelatedPartiesTab(name){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
    await this.page.getByRole('link', { name: `${name}` }).click();

  }

  async verifyBaseFieldsEditable(){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);

    await this.page.getByRole('textbox', { name: 'Name', exact: true }).click();
  await this.page.getByRole('textbox', { name: 'Name', exact: true }).fill('Aarav Bansal edit');
  await this.page.getByRole('textbox', { name: 'Foreign Character Name' }).click();
  await this.page.getByRole('textbox', { name: 'Foreign Character Name' }).fill('edit');
  await this.page.getByRole('textbox', { name: 'Given Name(s)', exact: true }).click();
  await this.page.getByRole('textbox', { name: 'Given Name(s)', exact: true }).fill('Aarav edit');
  await this.page.getByRole('textbox', { name: 'Surname', exact: true }).click();
  await this.page.getByRole('textbox', { name: 'Surname', exact: true }).fill('Bansal edit');
  await this.page.locator('div').filter({ hasText: /^Alias Name$/ }).nth(5).click();
  await this.page.getByRole('textbox', { name: 'Alias Name' }).fill('edit');
  await this.page.getByRole('textbox', { name: 'Former Given Name(s)' }).click();
  await this.page.getByRole('textbox', { name: 'Former Given Name(s)' }).fill('edit ');
  await this.page.getByRole('textbox', { name: 'Former Surname' }).click();
  await this.page.getByRole('textbox', { name: 'Former Surname' }).fill('test');

  await this.page.locator('.fui-Input__contentAfter > .___12fm75w').click();
  await this.page.getByRole('button', { name: '16, February,' }).click();

  await this.page.getByRole('button', { name: 'Search records for Place of' }).click();
  await this.page.getByLabel('Albania, AL').getByText('Albania').click();
  await this.page.getByRole('button', { name: 'Search records for Nationality, Lookup field' }).click();
  await this.page.getByText('Armenia').click();
  await this.page.getByRole('combobox', { name: 'Gender' }).click();
  await expect(this.page.getByRole('option', { name: 'Female' })).toBeVisible();
  await this.page.getByRole('option', { name: 'Female' }).click();
  
  await this.page.getByRole('button', { name: 'Search records for Occupation' }).click();
  await this.page.getByText('ADM', { exact: true }).click();
  await this.page.getByRole('button', { name: 'Search records for Address,' }).click();
  await this.page.getByText('Markerkant 13 10 1314 AN ALMERE - Almere -').click();
  }

}

module.exports = { BaseOnlyFieldRemainEditable };

