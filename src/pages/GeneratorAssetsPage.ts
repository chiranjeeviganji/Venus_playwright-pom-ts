import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AddGeneratorAssets extends BasePage {

  // main page locators
  private screen: Locator;
  private genassets: Locator;
  private addbutton: Locator;

 
  

  // form locators
  private Gen_Asset_Type: Locator;
  private eiaLookupList: Locator;
  private eiaPlantCode: Locator;
  private eiaGeneratorId: Locator;
  private eiaUnitCode: Locator;
  private reportableEntityType: Locator;
  private reportableEntityId: Locator;
  private relationshipType: Locator;
  private relationshipStartDate: Locator;
  private relationshipEndDate: Locator;
  private finalAdd: Locator;
  private selectbalanauth:Locator;


  constructor(page: Page) {
    super(page);

    // main page
    this.screen = this.page.locator("//a[text()=' Screens ']");
    this.genassets = this.page.locator("//a[@href='/entities/entities-to-generator-assets']");
    this.addbutton = this.page.locator("//button[text()='Import only Entities to Generator Assets']//following::button[text()='+ Add']");

    // frames
   

    // form fields
    this.selectbalanauth=this.page.locator("//div[text()='AEC']//following::div[text()='Alabama Electric Cooperative, Inc.']");

    this.Gen_Asset_Type = this.page.locator("//label[contains(.,'Gen Asset Type')]/following-sibling::div//select");
    this.eiaLookupList = this.page.locator("//label[contains(.,'EIA Lookup List:')]/following-sibling::div//input");
    this.eiaPlantCode =this.page.locator("//label[contains(.,'EIA Plant Code:')]/following-sibling::input");
    this.eiaGeneratorId = this.page.locator("//label[text()='EIA Generator ID:']//following-sibling::input");
    this.eiaUnitCode = this.page.locator("//label[text()='EIA Unit Code:']//following-sibling::input");
    this.reportableEntityType = this.page.locator("//label[contains(.,'Reportable Entity Type:')]/following-sibling::div//select");
    this.reportableEntityId = this.page.locator("//label[text()='Reportable Entity ID:']//following-sibling::input");
    this.relationshipType = this.page.locator("//label[text()='Relationship Type:']//following-sibling::div//select");
    this.relationshipStartDate = this.page.locator("//label[contains(text(),'Relationship End Date:')]/parent::div//input");
    this.relationshipEndDate = this.page.locator("//label[text()='Relationship Start Date:']//following-sibling::input");
    this.finalAdd = this.page.locator("//button[text()='Add']");
  }

  // methods

  //         await super.clickOnElement(this.selectbalanauth);


  async clickentity(){
    await super.clickOnElement(this.screen);this.genassets
    await super.clickOnElement(this.genassets)
  }

 
  

  async clickaddentity(){
    await super.clickOnElement(this.addbutton);
  }

  async selectAssetType(value: string){
    await super.selectGivenoptions(this.Gen_Asset_Type, value);
  }

  async enterLookup(value: string){
    await super.enterValueForInputElement(this.eiaLookupList, value);
  }

  async enterPlantCode(value: string){
    await super.enterValueForInputElement(this.eiaPlantCode, value);
  }
  
  
  async enterGeneratorId(value: string){
    await super.enterValueForInputElement(this.eiaGeneratorId, value);
  }

  async enterUnitCode(value: string){
    await super.enterValueForInputElement(this.eiaUnitCode, value);
  }

  async selectEntityType(value: string){
    await super.selectGivenoptions(this.reportableEntityType, value);
  }

  async enterEntityId(value: string){
    await super.enterValueForInputElement(this.reportableEntityId, value);
  }

  async selectRelationshipType(value: string){
    await super.selectGivenoptions(this.relationshipType, value);
  }

  async enterStartDate(value: string){
    await super.enterValueForInputElement(this.relationshipStartDate, value);
  }

  async enterEndDate(value: string){
    await super.enterValueForInputElement(this.relationshipEndDate, value);
  }

  async submitAdd(){
    await super.clickOnElement(this.finalAdd);
  }

}
