import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AddCategoryStatus extends BasePage{

    //Locators in main page
    private screen: Locator;
    private clickCategorystatus:Locator;
    private addbutton:Locator;
    //Locators in Frames
    //  private parent_frame: FrameLocator;
    // private child_frame: FrameLocator;

    //locators in child Frame form locators
    private categorystatus:Locator;
    private region:Locator;
    private effectivedate:Locator;
    private recordtype:Locator;
    private submit_add:Locator;
    



    constructor(page: any){
        super(page);
        //main page locators
        this.screen=this.page.locator("//a[text()=' Screens ']");
        this.clickCategorystatus=this.page.locator("//a[text()=' Category Status ']");
        this.addbutton=this.page.locator("//button[text()='+ Add']");
      // Frame locators
        // this.parent_frame=this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        // this.child_frame=this.parent_frame.frameLocator("//iframe[@src='https://mbr2.ferctariff.com/Entity/CatStatusAdd.aspx']");
       
        // inside childframe form locators
            this.categorystatus = this.page.locator("//label[contains(text(),'Category Status')]/following-sibling::div//select");
            this.region = this.page.locator("//label[contains(text(),'Region')]/parent::div//select");
            this.effectivedate = this.page.locator("//label[text()='Effective Date: ']//following::div/input[@placeholder='mm/dd/yyyy']");
            this.recordtype = this.page.locator("//label[contains(text(),'Record Type')]/following-sibling::div//select[@class='category-input ng-untouched ng-pristine ng-valid']");
            this.submit_add = this.page.locator("//button[text()='Add']");
                }
       //method declaration 
                //main entity methods
        async clickcategorystatus(){
            await super.clickOnElement(this.screen)
             await super.clickOnElement(this.clickCategorystatus)
        }
     
        async clickaddbutton(){
            await super.clickOnElement(this.addbutton);
        }
        async selectcategorystatus(Category: string){
            await super.selectGivenoptions(this.categorystatus, Category);
        }
        async select_region_value(Region_value: string){
            await super.selectGivenoptions(this.region,Region_value);
        }
        async enter_effectivedate(Effectivedate: string){
            await super.enterValueForInputElement(this.effectivedate, Effectivedate )
        }

        async select_recordtype_value(Recordtype:string){
            await super.selectGivenoptions(this.recordtype,Recordtype)
        }
        async submit_Add(){
            await super.clickOnElement(this.submit_add);
        }
    

}