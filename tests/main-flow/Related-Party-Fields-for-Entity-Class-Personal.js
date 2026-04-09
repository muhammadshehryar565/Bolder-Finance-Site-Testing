const { expect } = require('@playwright/test');
const { ensureLoggedIn, handlePopups } = require('../login/session');

class RelatedPartyFieldsForEntityClassPersonal {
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

  async verifyFeilds(){
    await ensureLoggedIn(this.page);
    await handlePopups(this.page);


    const elements = [
  'Alias Name',
  'Former Given Name(s)',
  'Former Surname',
  'Place of Birth',
  'Gender',
  'Nationality',
  'Occupation',
  'City',
  'ZIP / Postal Code',
  'Country'
];

for (const text of elements) {
  const locator = this.page.getByText(text, { exact: true });
  try {
    await expect(locator).toBeVisible({ timeout: 5000 });
    console.log(`✅ Found and visible: ${text}`);
  } catch (error) {
    console.error(`❌ Failed to locate: ${text}`);
    throw error; // rethrow so the test fails at the right spot
  }
}





    
  }




}

module.exports = { RelatedPartyFieldsForEntityClassPersonal };

