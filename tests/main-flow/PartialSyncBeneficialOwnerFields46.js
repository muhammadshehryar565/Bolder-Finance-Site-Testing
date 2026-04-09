const { expect } = require('@playwright/test');
const { ensureLoggedIn, handlePopups } = require('../login/session');

class PartialSyncBeneficialOwnerFields46 {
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
  async openConnectionsAndClickOnBeneficialOwnersTab(){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);
    await this.page.getByText('Connections').click();
    await this.page.getByRole('link', { name: 'Go to record' }).nth(3).click();
    

  }

  async verifyPartialSyncBeneficialOwnerFields(){
   
  let sourceEntity = await this.page.getByText('Source Entity*Source Entity');
  let lockediconLocator = sourceEntity.getByLabel('Locked Source Entity').getByText('');
  await expect(lockediconLocator).toBeVisible();
  await lockediconLocator.click();

  let destinationEntity = await this.page.getByText('Destination Entity*Destination Entity, Lookup, Readonly, RequiredArya S.A.+');
  let lockedicon2 = await destinationEntity.getByLabel('Locked Destination Entity').getByText('');
  await expect(lockedicon2).toBeVisible();

  let type = await this.page.getByText('TypeType, Lookup,');
  let lock3 = await type.getByLabel('Locked Type').getByText('');
  await expect(lock3).toBeVisible();


  // Locate the lock icon directly by its accessible label
const lock4 = this.page.getByLabel('Locked Appointed On');

// Assert visibility
await expect(lock4).toBeVisible();


  // let appointedOn = await this.page.locator('//label[normalize-space(text())="Appointed On"]/following::input[@aria-label="Date of Appointed On"][1]');
  // let lock4 = await appointedOn.getByLabel('Locked Appointed On').getByText('');
  // await expect(lock4).toBeVisible();

  // let EndOn = await this.page.locator('//input[@aria-label="Date of End On"]').click();
  // let lock5 = await EndOn.getByLabel('Locked End On').getByText('');
  // await expect(lock5).toBeVisible();
  
  }

}

module.exports = { PartialSyncBeneficialOwnerFields46 };    

