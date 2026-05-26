import { test, expect } from '../../fixtures/testFixtures';
import { readFileSync } from 'fs';

const data = JSON.parse(
  readFileSync('sample/login.json', 'utf-8')
);
// const rawData = readFileSync('sample/login.json', 'utf-8');
// const data = JSON.parse(rawData);
test.describe('Login Functionality', () => {
  test('complete flow', async ({ loginPage,accountPage,addCompanyPage,
    assetPage, addAuthPage,categoryStatusPage, mitigationsPage,selfLimitationPage,operatingReservesPage,  entityToEntityPage,
    addGeneratorAssets,entityToPPAPage,entityToVerticalAssetsPage,
   indicativeMSSPage,myprofilepage,
    config }) => {
    // login to the application
    await loginPage.navigateTo(config.baseUrl);
    await loginPage.login(data.credentials.username, data.credentials.password);
    
    // Update Account
await accountPage.clickAccount();
await accountPage.clickUpdateAccount();
 
await accountPage.enterAccountName(data.account.Accountname);
await accountPage.enterContactPerson(data.account.contactperson);
await accountPage.enterEmail(data.account.email);
await accountPage.clickSave();
 
// await accountPage.clickSave();

  //add company
  //  await addCompanyPage.clickCompany();
  //   await addCompanyPage.selectAccountGroupDropdown(data.company.accountGroup);
  //   await addCompanyPage.clickAddCompany();
  //   await addCompanyPage.enterCid(data.company.cid);
  //   await addCompanyPage.enterEmail(data.company.email);
  //   await addCompanyPage.enterCompanyName(data.company.companyName);
  //   await addCompanyPage.enterNotes(data.company.notes);
  //   await addCompanyPage.enterContactPerson(data.company.contactPerson);
  //   await addCompanyPage.enterContactEmail(data.company.contactEmail);
  //   await addCompanyPage.enterBillingPerson(data.company.billingPerson);
  //   await addCompanyPage.enterPhone1(data.company.phone1);
  //   await addCompanyPage.clickAddButton();

    // add asset
    await assetPage.clickAsset();
    await assetPage.clickAddAsset();
    //await assetPage.enterGenCode(data.asset.genCode);
    await assetPage.enterGenName(data.asset.genName);
    await assetPage.selectCountry(data.asset.country);
    await assetPage.selectState(data.asset.state);
    await assetPage.enterCapacity(data.asset.capacity);
    await assetPage.selectMonth(data.asset.month);
    await assetPage.enterYear(data.asset.year);
    await assetPage.clickAddButton();

// //     //  authentication in screens
    await addAuthPage.clickauthorization();
    await addAuthPage.clickAdd();
    await addAuthPage.enterAuthDocket(data.auth.authDocket);
    await addAuthPage.enterEffectiveDate(data.auth.authEffectiveDate);
    await addAuthPage.enterCancellationDocket(data.auth.cancellationDocket)
   await addAuthPage.enterEndDate(data.auth.endDate);
    await addAuthPage.selectRecordType(data.auth.recordType);
    await addAuthPage.clickAddAuth();
    
    // //categoryStatusPage
    await categoryStatusPage.clickcategorystatus();
    await categoryStatusPage.clickaddbutton();
    await categoryStatusPage.selectcategorystatus(data.categoryStatus.category);
    await categoryStatusPage.select_region_value(data.categoryStatus.region);
    await categoryStatusPage.enter_effectivedate(data.categoryStatus.effectiveDate);
    await categoryStatusPage.select_recordtype_value(data.categoryStatus.recordType);
    await categoryStatusPage.submit_Add();

    await mitigationsPage.clickEntity();
    await mitigationsPage.clickAddButton();
    await mitigationsPage.enterbalancingAuthority(data.mitigations.balancingAuthority);
    await mitigationsPage.enterMitigationNarrative(data.mitigations.mitigationNarrative)
    await mitigationsPage.enterEffectiveDate(data.mitigations.effectiveDate);
    await mitigationsPage.enterEndDate(data.mitigations.endDate);
    await mitigationsPage.selectRecordType(data.mitigations.recordType);
    await mitigationsPage.clickFinalAdd();//     //mitigations
  

// //         //selfLimitationPage

    await selfLimitationPage.clickEntity();
    await selfLimitationPage.clickAddButton();
    await selfLimitationPage.selectRegion(data.selfLimitation.region);
    await selfLimitationPage.enterbalancingAuthority(data.selfLimitation.balancingAuthority);
    await selfLimitationPage.enterEffectiveDate(data.selfLimitation.effectiveDate);
    await selfLimitationPage.enterEndDate(data.selfLimitation.endDate);
    await selfLimitationPage.selectRecordType(data.selfLimitation.recordType);
    await selfLimitationPage.clickFinalAdd();




//     //operatingReservesPage
  await operatingReservesPage.clickEntity();
  await operatingReservesPage.clickAddButton();
  await operatingReservesPage.enterbalancingAuthority(data.operatingReserves.authority);
  await operatingReservesPage.enter_Effective_Date(data.operatingReserves.effectiveDate);
  await operatingReservesPage.enter_enddate(data.operatingReserves.endDate);
  await operatingReservesPage.finalADD();


  
  await entityToEntityPage.clickEntityToEntity();
  await entityToEntityPage.clickAddButton();
  await entityToEntityPage.select_Reportable_Type(data.entityToEntity.reportableType);
  await entityToEntityPage.enter_Entity_ID(data.entityToEntity.entityId);
  await entityToEntityPage.enter_Docket(data.entityToEntity.docket);
  await entityToEntityPage.enter_Utility_ID(data.entityToEntity.utilityId);
  await entityToEntityPage.select_Utility_ID_Type(data.entityToEntity.utilityType);
  await entityToEntityPage.enter_Start_Date(data.entityToEntity.startDate);
  await entityToEntityPage.enter_End_Date(data.entityToEntity.endDate);
  await entityToEntityPage.select_Record_Type(data.entityToEntity.recordType);
  await entityToEntityPage.clickFinalAdd();

// //     //genarative assetes 

//     // await addGeneratorAssets.clickentity();
//     // await addGeneratorAssets.clickaddentity();
//     // await addGeneratorAssets.selectAssetType(data.generatorAssets.assetType);
//     // await addGeneratorAssets.enterLookup(data.generatorAssets.lookup);
//     // await addGeneratorAssets.enterPlantCode(data.generatorAssets.plantCode);
//     // await addGeneratorAssets.enterGeneratorId(data.generatorAssets.generatorId);
//     // await addGeneratorAssets.enterUnitCode(data.generatorAssets.unitCode);
//     // await addGeneratorAssets.selectEntityType(data.generatorAssets.entityType);
//     // await addGeneratorAssets.enterEntityId(data.generatorAssets.entityId);
//     // await addGeneratorAssets.selectRelationshipType(data.generatorAssets.relationshipType);
//     // await addGeneratorAssets.enterStartDate(data.generatorAssets.startDate)
//     // await addGeneratorAssets.enterEndDate(data.generatorAssets.endDate)
//     // await addGeneratorAssets.submitAdd()

//     // await entityToPPAPage.clickEntityToPPA();
//     // await entityToPPAPage.clickAddButton();
//     // await entityToPPAPage.selectEntityType(data.entityToPPA.entityType);
//     // await entityToPPAPage.enterEntityID(data.entityToPPA.entityId);
//     // await entityToPPAPage.enterLastChangedDate(data.entityToPPA.lastChangedDate);
//     // await entityToPPAPage.enterPPAAgreementID(data.entityToPPA.ppaAgreementId);
//     // await entityToPPAPage.selectCounterPartyType(data.entityToPPA.counterPartyType);
//     // await entityToPPAPage.enterCounterPartyID(data.entityToPPA.counterPartyId)
//     // await entityToPPAPage.selectPPAType(data.entityToPPA.ppaType);
//     // await entityToPPAPage.selectSupplyType(data.entityToPPA.supplyType);
//     // await entityToPPAPage.selectGenAssetType(data.entityToPPA.genAssetType);
//     // await entityToPPAPage.enterEIALookupList(data.entityToPPA.eiaLookup);
//     // await entityToPPAPage.enterSinkBalancingAuthority(data.entityToPPA.sinkBalancingAuthority);
//     // await entityToPPAPage.enterPPAStartDate(data.entityToPPA.ppaStartDate);
//     // await entityToPPAPage.enterFERCAssetGeneratorCode(data.entityToPPA.fercAssetGeneratorCode);
//     // await entityToPPAPage.enterAmount(data.entityToPPA.amount);
//     // await entityToPPAPage.selectRecordType(data.entityToPPA.recordType);
//     // await entityToPPAPage.clickFinalAdd();


// // //vertical Assets 

  await entityToVerticalAssetsPage.clickEntities();
  await entityToVerticalAssetsPage.clickAddButton();
  await entityToVerticalAssetsPage.selectEntityType(data.entityToVerticalAssets.entityType);
  await entityToVerticalAssetsPage.enterEntityId(data.entityToVerticalAssets.entityId);
  await entityToVerticalAssetsPage.selectVerticalAssetType(data.entityToVerticalAssets.verticalAssetType);
  await entityToVerticalAssetsPage.enterBalancingAuthority(data.entityToVerticalAssets.balancingAuthority);
  await entityToVerticalAssetsPage.enterRelationshipStartDate(data.entityToVerticalAssets.startDate);
  await entityToVerticalAssetsPage.enterRelationshipEndDate(data.entityToVerticalAssets.endDate);
  await entityToVerticalAssetsPage.selectRecordType(data.entityToVerticalAssets.recordType);
  await entityToVerticalAssetsPage.clickFinalAdd();

// // //indicative mss
  // await indicativeMSSPage.clickMssScreen();
  // await indicativeMSSPage.clickAddButton();
  // await indicativeMSSPage.selectStudyType(data.indicativeMSS.studyType);
  // // await indicativeMSSPage.selectStudyReferenceID(data.indicativeMSS.studyReferenceID);
  // await indicativeMSSPage.enterStudyEndYear(data.indicativeMSS.studyEndYear);
  // await indicativeMSSPage.enterBalancingAuthority(data.indicativeMSS.balancingAuthority);
  // await indicativeMSSPage.selectScenarioType(data.indicativeMSS.scenarioType);
  // await indicativeMSSPage.clickFinalAdd();


//    //my profile page
  await myprofilepage.clickMyProfile();
  await myprofilepage.clickUpdateProfile();
  await myprofilepage.enterFirstName(data.myProfile.firstname);
  await myprofilepage.enterLastName(data.myProfile.lastname);
  await myprofilepage.enterMobilePhone(data.myProfile.mobilephone);
  await myprofilepage.enterWorkPhone(data.myProfile.workphone);
  await myprofilepage.clickUpdate();
 
  
  
});
});