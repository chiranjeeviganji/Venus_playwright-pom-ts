import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class EntityToPPAPage extends BasePage {

    // Main page
    private screen: Locator;
    private clickppa: Locator;
    private add: Locator;

    // Frames
   

    // Form locators
    private entityType: Locator;
    private entityid: Locator;
    private lastChanged_Date: Locator;
    private PPAAgreement_id: Locator;
    private counter_party: Locator;
    private counter_partyid: Locator;
    private ppa_id: Locator;
    private supplytype: Locator;
    private gen_Asset: Locator;
    private eia_lookuplist: Locator;
    private balancig_Authority: Locator;
    private PPA_startdate: Locator;
    private asset_generotorcode: Locator;
    private record_type: Locator;
    private amountfinal: Locator;
    private add_Entity: Locator;

    constructor(page: Page) {
        super(page);

        // Main page locators
        this.screen = this.page.locator("//a[text()=' Screens ']");
        this.clickppa = this.page.locator("//a[@href='/entities/entities-to-ppas']");
        this.add = this.page.locator("//button[text()='Import only Entities to PPAs']//following::button[text()='+ Add']");

        // // Frames
        // this.parent_frame = this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        // this.child_frame = this.parent_frame.frameLocator("//iframe[@src='https://mbr2.ferctariff.com/Entity/EtoPPAsAdd.aspx']");

        // Form fields
        this.entityType = this.page.locator("//div[@class='form-field'][.//label[contains(.,'Entity Type')]]//select");
        this.entityid = this.page.locator("//div[@class='form-field'][.//label[contains(.,'Entity ID')]]//input");
        this.lastChanged_Date = this.page.locator("//label[contains(normalize-space(),'Last Changed Date')]/ancestor::div[contains(@class,'form-field')]//input");
        this.PPAAgreement_id = this.page.locator("//label[contains(normalize-space(),'PPA Agreement ID')]/ancestor::div[contains(@class,'form-field')]//input");
        this.counter_party = this.page.locator("//label[text()='Counter Party Type:']//following-sibling::div//select");
        this.counter_partyid = this.page.locator("//div[@class='form-field'][.//label[contains(.,'Counter Party ID')]]//input");
        this.ppa_id = this.page.locator("//div[@class='form-field'][.//label[contains(.,'PPA Type')]]//select");
        this.supplytype = this.page.locator("//div[@class='form-field'][.//label[contains(.,'Supply Type')]]//select");
        this.gen_Asset = this.page.locator("//label[contains(normalize-space(),'Gen Asset Type')]/ancestor::div[contains(@class,'form-field')]//select");
        this.eia_lookuplist = this.page.locator("//div[contains(@class,'form-field')][.//label[normalize-space()='EIA Lookup List:']]//input[@type='text']");
        this.balancig_Authority = this.page.locator("//label[normalize-space()='Sink Balancing Authority:']/ancestor::div[contains(@class,'form-field')]//input");
        this.PPA_startdate = this.page.locator("//label[contains(.,'PPA Start Date')]/parent::div//input[@type='date']");
        this.asset_generotorcode = this.page.locator("//label[contains(normalize-space(),'FERC Asset Generator Code')]/ancestor::div[contains(@class,'form-field')]//input");
        this.record_type = this.page.locator("//div[contains(@class,'form-field')][.//label[contains(normalize-space(),'Record Type')]]//select");
        this.amountfinal = this.page.locator("//label[text()='Amount:']//following-sibling::input");
        this.add_Entity = this.page.locator("//button[text()='Add']");
    }

    // Main page actions

    async clickEntityToPPA() {
        await super.clickOnElement(this.screen);
         await super.clickOnElement(this.clickppa);
    }

    async clickAddButton() {
        await super.clickOnElement(this.add);
    }

    // Frame actions

    async selectEntityType(type: string) {
        await super.selectGivenoptions(this.entityType, type);
    }

    async enterEntityID(id: string) {
        await super.enterValueForInputElement(this.entityid, id);
    }

    async enterLastChangedDate(date: string) {
        await super.enterValueForInputElement(this.lastChanged_Date, date);
    }

    async enterPPAAgreementID(id: string) {
        await super.enterValueForInputElement(this.PPAAgreement_id, id);
    }

    async selectCounterPartyType(type: string) {
        await super.selectGivenoptions(this.counter_party, type);
    }

    async enterCounterPartyID(id: string) {
        await super.enterValueForInputElement(this.counter_partyid, id);
    }

    async selectPPAType(type: string) {
        await super.selectGivenoptions(this.ppa_id, type);
    }

    async selectSupplyType(type: string) {
        await super.selectGivenoptions(this.supplytype, type);
    }

    async selectGenAssetType(type: string) {
        await super.selectGivenoptions(this.gen_Asset, type);
    }

    async enterEIALookupList(value: string) {
        await super.enterValueForInputElement(this.eia_lookuplist, value);
    }

    async enterSinkBalancingAuthority(authority: string) {
        await super.enterValueForInputElement(this.balancig_Authority, authority);
    }

    async enterPPAStartDate(date: string) {
        await super.enterValueForInputElement(this.PPA_startdate, date);
    }

    async enterFERCAssetGeneratorCode(code: string) {
        await super.enterValueForInputElement(this.asset_generotorcode, code);
    }

    async selectRecordType(type: string) {
        await super.selectGivenoptions(this.record_type, type);
    }

    async enterAmount(amount: string) {
        await super.enterValueForInputElement(this.amountfinal, amount);
    }

    async clickFinalAdd() {
        await super.clickOnElement(this.add_Entity);
    }
}