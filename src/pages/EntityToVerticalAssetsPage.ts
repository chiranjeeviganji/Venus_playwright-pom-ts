import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class EntityToVerticalAssetsPage extends BasePage {

    // Main page locators
    private screen: Locator;
    private verasset: Locator;
    private add: Locator;

    

    // Form locators
    private entity_Type: Locator;
    private entity_Id: Locator;
    private vertical_Asset: Locator;
    private balancingAuthority: Locator;
    private relationshipDate: Locator;
    private relationEnddate: Locator;
    private note: Locator;
    private record: Locator;
    private addVA: Locator;
    private selectbalanauth:Locator;

    constructor(page: Page) {
        super(page);

        // Main page
        this.screen = this.page.locator("//a[text()=' Screens ']");
        this.verasset = this.page.locator("//a[@href='/entities/entities-to-vertical-assets']");
        this.add = this.page.locator("//button[text()='Import only Entities to Vertical Assets']//following::button[text()='+ Add']");


        // Form locators
        this.entity_Type =this.page.locator("//label[text()='Entity Type:*']//following-sibling::select");
        this.entity_Id = this.page.locator("//label[text()='Entity ID#:*']//following::input[@placeholder='Enter entity ID']");
        this.vertical_Asset = this.page.locator("//label[text()='Vertical Asset Type:*']//following-sibling::select");
        this.balancingAuthority = this.page.locator("//label[text()='Balancing Authority:*']//following::input[@placeholder='Search or select...']");
        this.selectbalanauth=this.page.locator("//div[text()='AEC']//following::div[text()='Alabama Electric Cooperative, Inc.']");

        this.relationshipDate = this.page.locator("//label[text()='Relationship Start Date:*']//following-sibling::div/input[@placeholder='mm/dd/yyyy']");
        this.relationEnddate = this.page.locator("//label[contains(text(),'Relationship End Date')]//following-sibling::div/input[@placeholder='mm/dd/yyyy']");
        this.note = this.page.locator("//label[text()='Explanatory Notes:']//following::textarea[@placeholder='Enter explanatory notes']");
        this.record = this.page.locator("//label[text()='Record Type:*']//following::select");
        this.addVA = this.page.locator("//button[text()='Add']");
    }

    // Main page actions

    async clickEntities() {
        await super.clickOnElement(this.screen);
                await super.clickOnElement(this.verasset);

    }

   
    

    async clickAddButton() {
        await super.clickOnElement(this.add);
    }

    // Frame actions

    async selectEntityType(type: string) {
        await super.selectGivenoptions(this.entity_Type, type);
    }

    async enterEntityId(id: string) {
        await super.enterValueForInputElement(this.entity_Id, id);
    }

    async selectVerticalAssetType(type: string) {
        await super.selectGivenoptions(this.vertical_Asset, type);
    }

    async enterBalancingAuthority(balancingAuthority: string) {

        await super.enterValueAndClickOption(this.balancingAuthority, this.selectbalanauth, balancingAuthority );
       
    }

    async enterRelationshipStartDate(date: string) {
        await super.enterValueForInputElement(this.relationshipDate, date);
    }

    async enterRelationshipEndDate(date: string) {
        await super.enterValueForInputElement(this.relationEnddate, date);
    }

    async selectRecordType(type: string) {
        await super.selectGivenoptions(this.record, type);
    }

    async clickFinalAdd() {
        await super.clickOnElement(this.addVA);
    }
}