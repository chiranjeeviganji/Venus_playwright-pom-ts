import type { Page } from '@playwright/test';
import { expect, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

// Commented out imports for non-existent modules
// import { OperationCommonActions } from '../operationAQworkbasket/operationCommonAction';
// import { OpsAQWorkBasketTabs } from '../operationAQworkbasket/operationWorkBasketTabs';
// import { OpsTasksPage } from '../operationTaskPage/operationTaskPage';

// Stub type definitions for non-existent modules
const OpsTasksPage = {
    SharedWorkBasket: {
        SHARED_WORK_BASKET: 'Shared Work Basket'
    },
    TaskTableHeaders: {
        APPLICATION_NUMBER: 'Application Number'
    }
} as const;

// Stub for OperationCommonActions - using any for backwards compatibility
type OperationCommonActions = any;

// Stub for OpsAQWorkBasketTabs
const OpsAQWorkBasketTabs = {
    TabMenus: {
        IGO: 'IGO',
        DENY: 'DENY'
    }
} as const;

const SharedWorkBasket = OpsTasksPage.SharedWorkBasket;
const TaskTableHeaders = OpsTasksPage.TaskTableHeaders;

export class OpsMyTasksPage extends BasePage {
    commonMethods: any;

    public static readonly xpaths: { [key: string]: string } = {
        workbasketButtonDynamic: '//[text()="{0}"]/ancestor::button',
        myTaskTabDynamic: '//[text()="{0}"]/ancestor::button',
        listofapplicationsCheckbox: '(//table[@role="grid"])//tbody/tr/td[position() = count(//table[@role="grid"]//thead//th/preceding-sibling::th)]//following::input[@type="checkbox"]',
        workbasketListofApplication: '//table[@role="grid"]//tbody/tr/td[position() = count(//table[@role="grid"]//thead//th[.//[text()="{0}"]]/preceding-sibling::th) + 1]',
        workbasketApplicationXpathDynamic: '(//table[@role="grid"]//tbody/tr/td[position() = count(//table[@role="grid"]//thead//th[.//[text()="Application Number"]]/preceding-sibling::th) + 1]//div[text()="{0}"])[1]',
        individualAppTabIDdynamic: '//[contains(@aria-label,"Take me to application")and text()="{0}"]',
        tabbyLast4eappIDDynamic: '//[contains(text(), "{0}")]/ancestor::button[contains(@class,"grouped")]',
        listOfApplicationsDynamic: "//table[@role='grid']//tbody//tr//td[3]//div",
        myTaskTableHeaders: '(//table[@role="grid"]//thead//th//div[text()="Task"]//following::p[text()="{0}"])[1]',
        agentDetails: "//h5[text()='{0}']",
        decisionHistoryTabDynamic: "//div[text()='{0}']/following::div[text()='Decision Update']/following::div[contains(text(),'{1}')]",
        fundingDynamic: "//div[text()='Task']//following::div[text()='{0}']",
        dynamicTaskName: "//div[text()='Title']//following::p[text()='{0}']",
        fundingCardRootDynamic: "//div[contains(@class,'cardRoot')][.//div[contains(@class, 'MuiAccordionSummary-content')]//div[.//span[text()='Company Name']]//following-sibling::p[text()='{0}']]",
        ownerIdDynamic: "(//table[@role='grid'])//tbody/tr/td[position() = count(//table[@role='grid']//thead//th/preceding-sibling::th)]//following::td[.//p[text()='{0}']]"
    };

    public static myTasksTabs = {
        MAIN: 'Main',
        TRANSFER: 'Transfer'
    };

    public static taskItems = {
        AgentAppointment: 'Agent Appointment',
        AgentAppointmentfollowup: 'Agent Appointment follow up',
        OwnerIDVerification: 'Owner ID Verification',
        PoaReview: 'POA Review',
        POAReviewfollowup: 'POA Review follow up',
        AnnuitantIDfollowup: 'Annuitant ID follow up',
        AnnuitantIDVerification: 'Annuitant ID Verification',
        JointOwnerIDVerification: 'Joint Owner ID Verification',
        JointOwnerIDReview: 'Joint Owner ID Review',
        OwnerIDfollowup: 'Owner ID follow up',
        JointOwnerIDfollowup: 'Joint Owner ID follow up',
        OFACJointOwner: 'OFAC Joint Owner',
        OFACJointOwnerfollowup: 'OFAC Joint Owner follow up',
        OFACOwner: 'OFAC Owner',
        OFACOwnerfollowup: 'OFAC Owner follow up',
        OFACAnnuitant: 'OFAC Annuitant',
        OFACAnnuitantfollowup: 'OFAC Annuitant follow up',
        TrustReview: 'Trust Review',
        Trustfollowup: 'Trust follow up',
        UplineLicenseCheck: 'Upline License Check',
        UplineLicensefollowup: 'Upline License follow up',
        ReviewTransferPaperwork: 'Review transfer paperwork and send to transfer company',
        CallTransferCompanypapeworkRecieved: 'Call transfer company to confirm paperwork received',
        CallTransferCompanyInTransit: 'Call transfer company to confirm funds are in transit',
        FollowupCallTransferCompanytoConfirmFundsareinTransit: 'Follow-up Call transfer company to confirm funds are in transit',
        ConfirmAnEmailRecivedFromProducer: 'Confirm an Email was received from Producer on behalf of client to reduce funding amount',
        RemoveSuspenseItem: 'Remove suspense item from FAST',
        IsPolicyWithdrawnBeingFast: 'Is the policy being Withdrawn already in FAST?',
        FundsRecievedExpected: 'Have Funds for the Withdrawn policy been received or are they expected?',
        WithdrawDisburseallFundsinFAST: 'Withdraw/Disburse all Funds in FAST',
        policybeenreceivedoraretheyexpected: 'Have Funds for the Withdrawn policy been received or are they expected?',
        IsthepolicybeingWithdrawnalreadyinFAST: 'Is the policy being Withdrawn already in FAST?',
        ReviewTransferPaperwrkandSendtoTransferCompany: 'Review transfer paperwork and send to transfer company',
        FollowpCalltransfercompanyproducertoconfirmpaperworkreceived: 'Follow-up Call transfer company / producer to confirm paperwork received',
        Calltransfercompanytoconfirmpaperworkreceived: 'Call transfer company to confirm paperwork received',
        ConfirmanEmailwasreceivedfromProducerOnbehalfOfClientToreduceFundingAmnt: 'Confirm an Email was received from Producer on behalf of client to reduce funding amount',
        HaveFunsFortheWithdrawnPolicyBeenReceivedOrareTheyExpected: 'Have Funds for the Withdrawn policy been received or are they expected?',
        WaitingForClientFundsToComeIn: 'Waiting for client funds to come in',
        WaitingForTransferFundsToComeIn: 'Waiting for transfer funds to come in',
        Followupforpaperworkconfirmwetsignature: 'Follow-up for paperwork / confirm wet signature',
        Fundsreceived: 'Funds received',
        Suitability: 'Suitability',
        CrossBorder: 'Cross Border',
        CrossBorderfollowup: 'Cross Border follow up',
        LargeCase: 'Large Case',
        EntityReview: 'Entity Review',
        Suitabilityfollowup: 'Suitability follow up',
        CallTransferCompanyonCheckReceiptTimingandconfirmfundsarereceived: 'Call Transfer Company on Check Receipt Timing and confirm funds are received',
        Followupwithproduceronclientfundsandconfirmthatfundsarereceived: 'Follow-up with producer on client funds and confirm that funds are received'
    } as const;

    // Locators
    private readonly taskPageHeader: Locator;
    private readonly pagination: Locator;
    readonly tasksFilterTableButton: Locator;
    readonly tasksFilterTable_product: Locator;
    readonly tasksFilterTable_closeBtn: Locator;
    private readonly igoButton: Locator;
    private readonly yesContinueButton: Locator;
    private readonly taskHasBeenIgodConfirmationModal: Locator;
    private readonly decisionUpdate: Locator;
    readonly commentEditorDiv: Locator;
    readonly commentInput: Locator;
    readonly commentSendButton: Locator;
    readonly errorPopup: Locator;
    readonly uploadPopup: Locator;
    readonly documentCards: Locator;
    readonly invalidUploadText: Locator;
    readonly currentTaskCloseButton: Locator;
    readonly eAppNo: Locator;
    OperationCommonActions: OperationCommonActions;
    readonly searchIcon: Locator;
    readonly searchBar: Locator;
    readonly workbasketSearchBar: Locator;
    readonly uploadButton: Locator;
    readonly uploadFileInfoText: Locator;
    readonly documentTypeButton: Locator;
    readonly transferCompanyDropdown: Locator;
    readonly policyNumberDropdown: Locator;
    readonly closeUploadDialogButton: Locator;
    readonly firstCheckbox: Locator;
    readonly handOffButton: Locator;
    readonly toButton: Locator;
    readonly firstOption: Locator;
    readonly okButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.taskPageHeader = page.locator("//*[contains(@class, 'underlineHover') and text()='My Tasks']");
        this.pagination = page.locator('//div[contains(@class, "Pagination")]//p[contains(text(),"Rows per")]/following-sibling::div//*[@id="pagination-rows"]/..//following-sibling::p');
        this.tasksFilterTableButton = page.locator('button[aria-label="Filter Table"]');
        this.tasksFilterTable_product = page.locator("div[id='mui-component-select-product']");
        this.tasksFilterTable_closeBtn = page.getByRole('button', { name: 'Close' });
        this.igoButton = page.getByRole('button', { name: 'IGO', exact: true });
        this.yesContinueButton = page.getByRole('button', { name: 'Yes, Continue' });
        this.taskHasBeenIgodConfirmationModal = page.getByText("Task has been IGO'ed");
        this.decisionUpdate = page.locator('(//table[@role="grid"]//thead//th//div[text()="Task Event"]//following::tbody//tr//td[2])[1]');
        this.eAppNo = page.locator("//h6[contains(@class,'applicationId')]");
        this.commentEditorDiv = page.getByRole('textbox', { name: 'rdw-editor' }).locator('div').nth(2);
        this.commentInput = page.getByRole('textbox', { name: 'rdw-editor' });
        this.commentSendButton = page.getByRole('button', { name: 'send' });
        this.OperationCommonActions = null;
        this.errorPopup = page.locator('.MuiAlert-standardError');
        this.uploadPopup = page.locator('.MuiAlert-standardSuccess');
        this.documentCards = page.getByRole('button');
        this.invalidUploadText = page.getByText('Invalid file type.');
        this.currentTaskCloseButton = page.locator('.MuiButton-textPrimary').first().locator('..').getByRole('button').last();

        // Initialize document upload related locators
        this.uploadButton = page.getByRole('button', { name: 'Upload' });
        this.uploadFileInfoText = page.getByText('files supported JPG, PDF, DOC');
        this.documentTypeButton = page.locator("//div[@id='documentType-select' and normalize-space(text())='Application Supporting']");
        this.transferCompanyDropdown = page.locator('#mui-component-select-transferCompany');
        this.policyNumberDropdown = page.locator('#mui-component-select-policyNumber');
        this.closeUploadDialogButton = page.locator('div').filter({ hasText: /^Upload Document$/ }).locator('path');

        // Initialize handoff workflow locators
        this.firstCheckbox = page.getByRole('checkbox').nth(1);
        this.handOffButton = page.getByRole('button', { name: 'Hand Off' }).nth(0);
        this.toButton = page.getByRole('button').nth(1);
        this.firstOption = page.getByRole('option').nth(0);
        this.okButton = page.getByRole('button', { name: 'OK' });
        this.searchIcon = page.getByRole('button', { name: 'Search' });
        this.searchBar = page.getByRole('searchbox', { name: 'Search…' });
        this.workbasketSearchBar = page.getByRole('toolbar', { name: 'Table Toolbar' }).getByRole('textbox');
    }

    // Methods
    async verifyMyTaskPageHeader() {
        await super.waitForListOfElementstoBeVisibleorHidden([this.taskPageHeader], { state: 'VISIBLE' });
    }

    async verifyMyTaskPageTabs(tab: keyof typeof OpsMyTasksPage.myTasksTabs) {
        const tabLocator = super.getDynamicLocatorFromChild(OpsMyTasksPage.xpaths, 'myTaskTabDynamic', tab);
        await super.waitForListOfElementstoBeVisibleorHidden([tabLocator], { state: 'VISIBLE' });
    }

    async clickFirstCheckbox() {
        await this.firstCheckbox.click();
    }

    async clickHandOffButton() {
        await this.handOffButton.click();
    }

    async clickToButton() {
        await super.clickOnElement(this.toButton);
    }

    async selectFirstUserOption(): Promise<string> {
        const name = await this.firstOption.innerText();
        await super.clickOnElement(this.firstOption);
        return name;
    }

    async clickOkButton() {
        await super.clickOnElement(this.okButton);
    }

    async handOffFirstTaskToFirstUser() {
        await this.clickFirstCheckbox();
        await this.clickHandOffButton();
        await this.clickToButton();
        const name = await this.selectFirstUserOption();
        await this.clickOkButton();
        return name;
    }

    async goToGivenMyTaskTab(tab: keyof typeof OpsMyTasksPage.myTasksTabs) {
        const tabLocator = super.getDynamicLocatorFromChild(OpsMyTasksPage.xpaths, 'myTaskTabDynamic', OpsMyTasksPage.myTasksTabs[tab]);
        await super.waitForListOfElementstoBeVisibleorHidden([tabLocator], { state: 'VISIBLE' });
        await super.clickOnElement(tabLocator);
    }

    async verifyAllRecordsAreLoadedInWorkbasket() {
        await expect.poll(async () => {
            const paginationText = await this.pagination.textContent();
            return paginationText && paginationText.match(/^1-\d+ of \d+/);
        }, {
            timeout: 15000,
            intervals: [500]
        }).toBeTruthy();
    }

    async getlistofApplicationIDsinWorkasket(taskHeader: keyof typeof TaskTableHeaders): Promise<string> {
        const headerText = TaskTableHeaders[taskHeader];
        const giveneAppFieldDataLocator = super.getDynamicLocatorFromChild(OpsMyTasksPage.xpaths, 'workbasketListofApplication', headerText);
        const allLocators = await giveneAppFieldDataLocator.all();

        if (allLocators.length > 0) {
            let selectedLocator: Locator;
            if (allLocators.length === 1) {
                selectedLocator = allLocators[0];
            } else {
                const randomIndex = Math.floor(Math.random() * allLocators.length);
                selectedLocator = allLocators[randomIndex];
            }
            await selectedLocator.waitFor({ state: 'visible' });
            const text = await selectedLocator.textContent();
            if (text !== null) {
                return text.replace('Application Number', '').trim();
            } else {
                throw new Error('The text content of the selected locator is null.');
            }
        } else {
            throw new Error(`No elements found for header: ${String(taskHeader)}`);
        }
    }

    async waitForWorkBasketToLoad(taskHeader: keyof typeof TaskTableHeaders) {
        const headerText = TaskTableHeaders[taskHeader];
        const giveneAppFieldDataLocator = super.getDynamicLocatorFromChild(OpsMyTasksPage.xpaths, 'workbasketListofApplication', headerText);
        const allLocators = await giveneAppFieldDataLocator.all();

        for (const locator of allLocators) {
            await locator.waitFor({ state: 'visible' });
        }

        if (allLocators.length > 0) {
            await super.waitForListOfElementsToBeVisibleOrHidden([allLocators[1], allLocators[2]], { state: 'VISIBLE' });
        }
    }

    async clickOnWorkbasket(
        sideBarNavmeneu: keyof typeof SharedWorkBasket,
        taskHeader: keyof typeof TaskTableHeaders
    ) {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'workbasketButtonDynamic',
            SharedWorkBasket[sideBarNavmeneu]
        );

        await expect.poll(async () => {
            await super.clickOnElement(workbasketLocator);
            const classAttr = await workbasketLocator.getAttribute('class');
            return classAttr?.includes('textSecondary') ?? false;
        }, {
            timeout: 10000,
            intervals: [500, 300]
        }).toBe(true);

        await super.waitForListOfElementsToBeVisibleOrHidden([this.page.locator('//[text()="All"]/ancestor::button')], { state: 'VISIBLE' });
        await this.verifyAllRecordsAreLoadedInWorkbasket();
    }

    async openTaskinWorkBasketbyeAppID(eappID: string) {
        const eappIDlocator = await super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'workbasketApplicationXpathDynamic',
            eappID
        );
        await super.clickOnElement(eappIDlocator);

        const openedeappID = await super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'individualAppTabIDdynamic',
            eappID
        );
        await super.waitForListOfElementsToBeVisibleOrHidden([openedeappID], { state: 'VISIBLE' });

        const lastFour = eappID.slice(-4);
        const lastFourLocator = await super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'tabbyLast4eappIDDynamic',
            lastFour
        );
        await super.clickOnElement(lastFourLocator);
        await super.waitForListOfElementstoBeVisibleorHidden([openedeappID], { state: 'VISIBLE' });
    }

    async waitForEappIDToBeNotVisible(eappID: string) {
        const lastFour = eappID.slice(-4);
        const lastFourLocator = await super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'tabbyLast4eappIDDynamic',
            lastFour
        );
        await super.waitForListOfElementstoBeVisibleorHidden([lastFourLocator], { state: 'HIDDEN' });
    }

    async searchForApplication(applicationId: string) {
        let isWorkbasketSearch = true;
        await expect(async () => {
            await super.clickOnElement(this.searchIcon);
            if (!(await this.workbasketSearchBar.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false))) {
                await this.searchBar.waitFor({ state: 'visible', timeout: 3000 });
                isWorkbasketSearch = false;
            }
        }).toPass();

        if (!isWorkbasketSearch) {
            await this.searchBar.fill(applicationId);
        } else {
            await this.workbasketSearchBar.fill(applicationId);
        }
    }

    async clickCommentsTab() {
        await this.clickTab('Comments');
    }

    async clickDocumentsTab() {
        await this.clickTab('Documents');
    }

    async expectCommentToBeVisible(comment: string) {
        await expect(this.page.getByRole('gridcell', { name: comment })).toBeVisible({ timeout: 10000 });
    }

    async addComment(comment: string) {
        await this.commentEditorDiv.click();
        await this.commentInput.fill(comment);
        const [response] = await Promise.all([
            this.page.waitForResponse((resp: any) => resp.url().includes('/comments') && resp.request().method() === 'POST'),
            this.commentSendButton.click()
        ]);
    }

    async clickTab(tabName: string) {
        await this.page.getByRole('tab', { name: tabName }).click();
    }

    async searchEappforTransferTask(applicationId: string, taskHeader?: keyof typeof OpsMyTasksPage.taskItems, openGivenTask = false) {
        await this.searchForApplication(applicationId);
        let dynamicParentLocator;

        if (taskHeader) {
            dynamicParentLocator = await this.page.locator(
                `(//table[@role="grid"]//tbody/tr[.//td//*[text()="${applicationId}"] and .//td//*[text()="${OpsMyTasksPage.taskItems[taskHeader]}"]])[1]`
            );
        } else {
            return;
        }

        if (openGivenTask) {
            await super.waitForListOfElementstoBeVisibleorHidden([dynamicParentLocator], { state: 'VISIBLE' });
            await super.clickOnElement(dynamicParentLocator);
            return;
        }

        await super.waitForListOfElementstoBeVisibleorHidden([dynamicParentLocator], { state: 'VISIBLE' });
        await this.openTaskinWorkBasketbyeAppID(applicationId);
    }

    async getEappForTransferTask(taskHeader: keyof typeof OpsMyTasksPage.taskItems) {
        const dynamicParentLocator = await this.page.locator(
            `(//table[@role="grid"]//tbody/tr[.//td//*[text()="${OpsMyTasksPage.taskItems[taskHeader]}"]])[1]`
        );
        await super.waitForListOfElementstoBeVisibleorHidden([dynamicParentLocator], { state: 'VISIBLE' });
        await dynamicParentLocator.click();
    }

    async clickTaskWithName(taskName: string, index: number = 0) {
        await this.page.getByText(taskName).nth(index).click();
    }

    async searchEappforTransferTaskWithTransferCompanyName(
        applicationId: string,
        taskHeader?: keyof typeof OpsMyTasksPage.taskItems,
        transferCompanyName?: string,
        returnPolicyNumber: boolean = false
    ) {
        await this.searchForApplication(applicationId);
        let dynamicParentLocator;

        if (taskHeader && transferCompanyName) {
            dynamicParentLocator = await this.page.locator(
                `xpath=//table[@role="grid"]//tbody/tr[.//td//*[text()="${applicationId}"] and .//td//*[text()="${OpsMyTasksPage.taskItems[taskHeader]}"] and .//td//*[text()="${transferCompanyName}"]]`
            );
        } else if (taskHeader) {
            dynamicParentLocator = await this.page.locator(
                `(//table[@role="grid"]//tbody/tr[.//td//*[text()="${applicationId}"] and .//td//*[text()="${OpsMyTasksPage.taskItems[taskHeader]}"]])[1]`
            );
        } else {
            dynamicParentLocator = this.page.getByRole('gridcell').getByText(applicationId);
        }

        if (returnPolicyNumber) {
            await super.waitForListOfElementstoBeVisibleorHidden([dynamicParentLocator], { state: 'VISIBLE' });
            const policyNumberLocator = dynamicParentLocator.locator(
                `xpath=./td/div[text()="Surrender Co Policy Number"]/following-sibling::div`
            );
            const policyNumber = await super.getTextContents(policyNumberLocator);
            await super.clickOnElement(dynamicParentLocator);
            return policyNumber;
        }

        await super.clickOnElement(dynamicParentLocator);
    }

    async clickOnMyTaskSearchIconAndEnterWithdrawAPPId(applicationId: string) {
        const searchIcon1 = this.page.locator("//button[@aria-label='Search']");
        await super.clickOnElement(searchIcon1);
        const searchicon = await this.page.locator("//div[@aria-label='Search']//input");
        await super.clickOnElement(searchicon);
        await searchicon.fill(applicationId);
    }

    async clickOnTaskinWorkBasketbyeOWnerInfo(taskhederitems: keyof typeof OpsMyTasksPage.taskItems) {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'ownerIdDynamic',
            OpsMyTasksPage.taskItems[taskhederitems]
        );
        await super.waitForListOfElementstoBeVisibleorHidden([workbasketLocator.first()], { state: 'VISIBLE' });
        await super.clickOnElement(workbasketLocator.first());
    }

    async clickOnTaskByIndex(index: number) {
        const taskLocator = this.page.locator(`//table[@role="grid"]//tbody/tr[${index + 1}]`);
        await super.waitForListOfElementstoBeVisibleorHidden([taskLocator], { state: 'VISIBLE' });
        await super.clickOnElement(taskLocator);
    }

    async verifyRescheduleinHistory(
        taskhederitems: keyof typeof OpsMyTasksPage.taskItems,
        date: string
    ) {
        const headerCell = this.page
            .getByRole('gridcell', { name: OpsMyTasksPage.taskItems[taskhederitems], exact: true })
            .first();
        const rescheduleCell = headerCell.locator('..').locator('td').nth(2);
        await expect(rescheduleCell).toHaveText(new RegExp(`.*${date}$`), { timeout: 5000 });
    }

    async verifyDecisioninHistory(
        taskhederitems: keyof typeof OpsMyTasksPage.taskItems,
        tabName: keyof typeof OpsAQWorkBasketTabs.TabMenus
    ) {
        let decisionText = '';

        if (tabName === 'IGO') {
            decisionText = 'Approved';
            const decisionHistoryTab = super.getDynamicLocatorFromChild(
                OpsMyTasksPage.xpaths,
                'decisionHistoryTabDynamic',
                OpsMyTasksPage.taskItems[taskhederitems],
                decisionText
            );
            await super.waitForListOfElementstoBeVisibleorHidden([decisionHistoryTab.first()], { state: 'VISIBLE' });
        }

        if (tabName === 'DENY') {
            decisionText = 'Denied';
            const decisionHistoryTab = super.getDynamicLocatorFromChild(
                OpsMyTasksPage.xpaths,
                'decisionHistoryTabDynamic',
                OpsMyTasksPage.taskItems[taskhederitems],
                decisionText
            );
            await super.waitForListOfElementstoBeVisibleorHidden([decisionHistoryTab], { state: 'VISIBLE' });
        }
    }

    async verifyAllGentDetails(sideNav: keyof typeof OpsMyTasksPage.taskItems) {
        const agentLocator = await super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'agentDetails',
            OpsMyTasksPage.taskItems[sideNav]
        );

        if (await agentLocator.isVisible()) {
            await super.hoverOverElementandVerifyElements(agentLocator);
            await super.waitForListOfElementstoBeVisibleorHidden([agentLocator], { state: 'VISIBLE' });
        } else {
            await super.waitForListOfElementstoBeVisibleorHidden(
                [this.page.locator('//div[text()="Sorry, no matching records found"]')],
                { state: 'VISIBLE' }
            );
        }
    }

    async getTransferDetailsFromOpenedTransferTask(
        taskhederitems: keyof typeof OpsMyTasksPage.taskItems
    ): Promise<{ companyName: string; surrenderPolicyNumber: string }> {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'agentDetails',
            OpsMyTasksPage.taskItems[taskhederitems]
        );
        await super.waitForListOfElementstoBeVisibleorHidden([workbasketLocator], { state: 'VISIBLE' });

        const parentTransferLocator = this.page.locator(
            `//div[.//*[contains(text(),"Transfer Policy Details")]]/ancestor::div[contains(@class, "rounded")]`
        );
        const companyNameLocator = parentTransferLocator.locator(
            `//div//p[text()="Company Name"]/following-sibling::p`
        );
        const surrenderNumberLocator = parentTransferLocator.locator(
            `//div//p[text()="Surrender Policy Number"]/following-sibling::p`
        );

        if (await companyNameLocator.isVisible()) {
            await expect.poll(async () => {
                const text = await companyNameLocator.textContent();
                return text && /^[A-Za-z0-9]/.test(text) ? text : undefined;
            }, { timeout: 15000, intervals: [100, 200, 300] }).toBeTruthy();
        }

        let surrenderNumber: string | null = null;
        let companyName: string | null = null;

        if (await surrenderNumberLocator.isVisible()) {
            surrenderNumber = await surrenderNumberLocator.textContent();
            companyName = await companyNameLocator.textContent();
        }

        return {
            companyName: typeof companyName === 'string' ? companyName : '',
            surrenderPolicyNumber: typeof surrenderNumber === 'string' ? surrenderNumber : ''
        };
    }

    async getLatestMyTaskApplication(): Promise<string> {
        const myTasklatesteAppIdLocator = this.page.locator('//table[@role="grid"]//tbody/tr/td[3]');
        const eAppId = await super.getTextContents(myTasklatesteAppIdLocator.first());
        console.log('applivation no', eAppId);

        const checkBox = `(//table[@role="grid"]//tbody/tr/td[position() = count(//table[@role="grid"]//thead//th[.//*[text()="${eAppId}"]]/preceding-sibling::th) + 1])[1]`;
        const checkBoxLocator = this.page.locator(checkBox);
        await super.clickOnElement(checkBoxLocator);

        return typeof eAppId === 'string' ? eAppId : '';
    }

    async clickOnAppicationCheckBox(eAppId: string) {
        const checkBox = `(//table[@role="grid"]//tbody/tr/td[position() = count(//table[@role="grid"]//thead//th[.//*[text()="${eAppId}"]]/preceding-sibling::th) + 1])[1]`;
        const checkBoxLocator = this.page.locator(checkBox);
        await super.clickOnElement(checkBoxLocator);
    }

    async verifyPolicySearchFunding(taskhederitems: keyof typeof OpsMyTasksPage.taskItems) {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'fundingDynamic',
            OpsMyTasksPage.taskItems[taskhederitems]
        );

        await expect.poll(async () => {
            try {
                await super.waitForListOfElementstoBeVisibleorHidden([workbasketLocator.first()], { state: 'VISIBLE' });
                return true;
            } catch {
                return false;
            }
        }, { timeout: 15000, intervals: [500, 300] }).toBe(true);
    }

    async verifyPolicySearchFundingWithDrawn(taskhederitems: keyof typeof OpsMyTasksPage.taskItems) {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'fundingDynamic',
            OpsMyTasksPage.taskItems[taskhederitems]
        );
        await super.waitForListOfElementstoBeVisibleorHidden([workbasketLocator.first()], { state: 'VISIBLE' });
    }

    async selectMultipleApllicationscheckboxes(
        taskHeader: keyof typeof OpsTasksPage.TaskTableHeaders,
        applicationId: string,
        value: number
    ) {
        await this.searchForApplication(applicationId);
        const headerText = OpsTasksPage.TaskTableHeaders[taskHeader];
        const giveneAppFieldDataLocator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'listofapplicationsCheckbox',
            headerText
        );
        const selectedLocators = (await giveneAppFieldDataLocator.all()).slice(0, value);

        for (const locator of selectedLocators) {
            await super.waitForListOfElementstoBeVisibleorHidden([locator], { state: 'VISIBLE' });
            await super.clickOnElement(locator);
        }
    }

    async clickOnTaskNames(taskhederitems: keyof typeof OpsMyTasksPage.taskItems) {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'dynamicTaskName',
            OpsMyTasksPage.taskItems[taskhederitems]
        );
        await super.waitForListOfElementstoBeVisibleorHidden([workbasketLocator]);
        await super.clickOnElement(workbasketLocator.first());
    }

    async verifyTaskNotPresentInMyTasks(
        applicationId: string,
        taskHeader: keyof typeof OpsMyTasksPage.taskItems
    ) {
        const numberOfTasks = await this.page
            .locator(`(//table[@role="grid"]//tbody/tr[.//td//*[text()="${applicationId}"] and .//td//*[text()="${OpsMyTasksPage.taskItems[taskHeader]}"]])[1]`)
            .count();
        expect(numberOfTasks).toBe(0);
    }

    async getPolicyNumberFromInstitute(id: string, instituteName: string): Promise<string> {
        const dynamicParentLocator = await this.page
            .locator(`xpath=//table[@role="grid"]//tbody/tr[.//td//*[text()="${id}"] and .//td//*[text()="${instituteName}"]]`)
            .first();
        await super.waitForListOfElementstoBeVisibleorHidden([dynamicParentLocator], { state: 'VISIBLE' });
        const policyNumberLocator = dynamicParentLocator.locator(
            `xpath=./td/div[text()="Surrender Co Policy Number"]/following-sibling::div`
        );
        const policyNumber = await super.getTextContents(policyNumberLocator);
        return Array.isArray(policyNumber) ? policyNumber.join(', ') : policyNumber ?? '';
    }

    async verifyTheCheckReviewDate(application: string) {
        const checkreviewDateXPath = `(//table[@role="grid"]//tbody/tr[.//td//*[text()="${application}"]]//following-sibling::div)[3]`;
        const applicationDateLocator = this.page.locator(checkreviewDateXPath);
        await super.waitForListOfElementstoBeVisibleorHidden([applicationDateLocator]);
        const [validateDateText] = await super.getTextContents(applicationDateLocator);

        const validateDate = new Date(validateDateText);
        const currentDate = new Date();
        const tenDaysLater = new Date(currentDate);
        tenDaysLater.setDate(currentDate.getDate() + 10);

        const isTenPlusDays = validateDate >= tenDaysLater;
        console.log('Validate Date:', validateDate.toDateString());
        console.log('Current Date + 10:', tenDaysLater.toDateString());
        console.log('Is at least 10 days later?', isTenPlusDays);

        return isTenPlusDays;
    }

    async getInstituteName(index: number = 0): Promise<string> {
        const firstRow = this.page.locator('tbody tr').nth(index);
        const instituteCell = firstRow.locator('[data-testid^="MuiDataTableBodyCell-"][data-colindex="6"]');
        return instituteCell.innerText();
    }

    async openUploadDialog() {
        await this.uploadButton.click();
    }

    async uploadFileWithChooser(filePath: string) {
        const [fileChooser] = await Promise.all([
            this.page.waitForEvent('filechooser'),
            this.uploadFileInfoText.click()
        ]);
        await fileChooser.setFiles(filePath);
    }

    async selectDocumentType(docType: string) {
        await this.documentTypeButton.click();
        await this.page.getByRole('option', { name: docType }).click();
    }

    async selectTransferCompany(companyName: string) {
        await this.transferCompanyDropdown.click();
        await this.page.getByRole('option', { name: companyName }).first().click();
    }

    async selectTransferCompanyByIndex(index: number) {
        await this.transferCompanyDropdown.click();
        const companyName = await this.page.getByRole('option').nth(index).innerText();
        await this.page.getByRole('option').nth(index).click();
        return companyName;
    }

    async getDocumentSrc(documentName: string): Promise<string | null> {
        const documentLocator = this.page
            .getByRole('listitem')
            .filter({ hasText: documentName })
            .first();
        await documentLocator.click();

        let src: string | null = null;
        await expect.poll(async () => {
            src = await this.page.locator(`iframe[title="${documentName}.pdf"]`).getAttribute('src');
            return src !== null;
        }, { timeout: 30000, intervals: [500] }).toBeTruthy();

        return src;
    }

    async verifyAndGetMultipleTransferCompanies(): Promise<string[]> {
        await this.transferCompanyDropdown.click();
        const options = await this.page.getByRole('option').allTextContents();
        await this.page.getByRole('option').first().click();
        expect(options.length).toBeGreaterThan(1);
        return options;
    }

    async closeUploadDialog() {
        await this.closeUploadDialogButton.click();
    }

    async selectFirstPolicyNumber() {
        await this.policyNumberDropdown.click();
        await this.page.getByRole('option').first().click();
    }

    async clickUploadButton() {
        await this.uploadButton.click();
        await this.clickRefreshButton();
    }

    async validateErrorPopup(expectedText: string) {
        await expect(this.errorPopup.getByText(expectedText)).toBeVisible();
    }

    async clickRefreshButton() {
        const refreshButton = this.page.getByRole('button', { name: 'Refresh' }).first();
        await refreshButton.click();
    }

    async validateUpload(fileName: string) {
        await expect(this.uploadPopup).toBeVisible();
        await this.clickRefreshButton();
        await this.validateFileInDocuments(fileName);
    }

    async validateFileInDocuments(fileName: string) {
        const today = new Date();
        const dateString = today.toLocaleDateString('en-US');
        const dynamicXpath = `//div[contains(@class, "MuiButtonBase-root") and contains(@class, "MuiListItemButton-root")][.//span[contains(text(), "${dateString}")] and //p[contains(text(), "${fileName}")]]`;
        const locatorofdoc = this.page.locator(dynamicXpath);
        await expect(locatorofdoc).toBeVisible();
    }

    async validateFileNotInDocuments(fileName: string) {
        const today = new Date();
        const dateString = today.toLocaleDateString('en-US');
        const dynamicXpath = `//div[contains(@class, "MuiButtonBase-root") and contains(@class, "MuiListItemButton-root")][.//span[contains(text(), "${dateString}")] and //p[contains(text(), "${fileName}")]]`;
        const locatorofdoc = this.page.locator(dynamicXpath);
        await expect(locatorofdoc).toBeHidden();
    }

    async validateInvalidUpload() {
        await expect(this.invalidUploadText).toBeVisible();
    }

    async closeCurrentTask() {
        await this.currentTaskCloseButton.click();
    }

    async openTaskByAppIdAndTaskName(
        applicationId: string,
        taskName: keyof typeof OpsMyTasksPage.taskItems
    ) {
        const checkboxLocator = this.page
            .getByRole('gridcell')
            .getByText(OpsMyTasksPage.taskItems[taskName], { exact: true })
            .locator('../../..')
            .getByText(applicationId, { exact: true })
            .locator('../..')
            .getByRole('checkbox');
        await checkboxLocator.click();
        await this.page.getByText('Open').click();
    }

    async verifyTaskNames(taskhederitems: keyof typeof OpsMyTasksPage.taskItems) {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'dynamicTaskName',
            OpsMyTasksPage.taskItems[taskhederitems]
        );
        await super.waitForListOfElementstoBeVisibleorHidden([workbasketLocator]);
        await super.clickOnElement(workbasketLocator.first());
    }

    async verifyIFACNotVisible(taskhederitems: keyof typeof OpsMyTasksPage.taskItems) {
        const workbasketLocator: Locator = super.getDynamicLocatorFromChild(
            OpsMyTasksPage.xpaths,
            'dynamicTaskName',
            OpsMyTasksPage.taskItems[taskhederitems]
        );
        await super.waitForListOfElementstoBeVisibleorHidden([workbasketLocator], { state: 'HIDDEN' });
    }
}

