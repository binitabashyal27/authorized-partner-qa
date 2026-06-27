const { expect } = require('@playwright/test');
const { chromium } = require('playwright');
const { getOTP } = require('./utils/email'); // Ensure email.js is in utils/email

(async () => {
  // Browser interactive layout setup window viewport display allocation configurations alignment limits control loop mechanics
  const browser = await chromium.launch({
    headless: false,
    slowMo: 50
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    
    await page.goto('https://authorized-partner.vercel.app', {
      waitUntil: 'domcontentloaded'
    });

    console.log("🚀 Site opened successfully");

    // -----------------------------
    // STEP 1: GET STARTED
    // -----------------------------
    await page.getByRole('link', { name: 'Get Started' })
      .getByRole('button')
      .click();

    // -----------------------------
    // STEP 2: TERMS
    // -----------------------------
    await page.getByRole('checkbox', { name: 'I agree to the Terms of' })
      .click(); 

    await page.getByRole('button', { name: 'Continue' }).click();

    // -----------------------------
    // STEP 3: BASIC INFO
    // -----------------------------
    const email = `itsmebinita27+${Date.now()}@gmail.com`;
    const phone = `98${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`;

    await page.getByRole('textbox', { name: 'First Name' }).fill('Binita');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Bashyal');
    await page.getByRole('textbox', { name: 'Email Address' }).fill(email);
    await page.getByRole('textbox', { name: 'Phone Number' }).fill(phone);

    await page.locator('input[name="password"]').fill('Apple12$');
    await page.locator('input[name="confirmPassword"]').fill('Apple12$');

    // Click Next - target email processing sequence begins
    await page.getByRole('button', { name: 'Next' }).click();
    console.log("➡️ 'Next' button clicked. User setup data submitted.");

    // -----------------------------
    // STEP 4: OTP HANDLING (EXACT EMAIL ROUTING SYNC VALUE EXTRACTION)
    // -----------------------------
    console.log("⏳ Waiting 3 seconds for backend database email routers pipeline to trigger hooks...");
    await page.waitForTimeout(3000); 

    console.log("📩 Waiting for OTP screen layout components to render...");
    const otpInput = page.locator('div form input, input[placeholder*="OTP"], input:not([name])').first();
    await otpInput.waitFor({ state: 'visible', timeout: 30000 });
    console.log("🎯 OTP input interface matched cleanly!");

    //  FIX: Direct absolute tracking identification verification string argument passed down into backend execution lookup flow loop configuration:
    const otp = await getOTP(email); 
    console.log("✅ PERFECT SESSION VALUE VERIFIED MATCH TRANSFERRED TO APP RUNTIME INTERACTION PIPELINE:", otp);

    // Human typing simulation entries structures mapping configurations parameters checks blocks allocations limits metrics alignment bounds
    await otpInput.click();
    await otpInput.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    
    await page.keyboard.type(otp.toString(), { delay: 150 }); 
    console.log("⌨️ Dynamic validation security code input tracking entry simulated.");

    const verifyBtn = page.locator('button:has-text("Verify Code"), button:has-text("Verify"), button[type="submit"]').first();
    await verifyBtn.click();
    console.log("📲 Form layout verification processing trigger execution broadcast sent.");

    
    // STEP 5: AGENCY INFO
    
    console.log("📂 Waiting for Agency input fields transition to resolve layout elements...");
    const agencyNameInput = page.locator('input[placeholder*="Agency Name" i], input[name*="agency" i], input[id*="name" i], input[placeholder*="Name" i]').first();
    
    await agencyNameInput.waitFor({ state: 'visible', timeout: 30000 });
    console.log("✅ Verification successful! Access Granted. Agency layout interface initialized.");

    await agencyNameInput.fill('Vrit Tech');
    await page.getByRole('textbox', { name: 'Role in Agency' }).fill('Manager');

    await page.getByRole('textbox', { name: 'Email Address' })
      .fill(`agency${Date.now()}@gmail.com`);

    await page.getByRole('textbox', { name: 'Website' }).fill('vrittech.com');
    
    await page.getByRole('textbox', { name: 'Address', exact: true })
      .fill('Shankhamul');

    await page.getByRole('combobox').click();
    await page.getByText('Nepal').click();

    await page.getByRole('button', { name: 'Next' }).click();

    // -----------------------------
    // STEP 6: EXPERIENCE
    // -----------------------------
    await page.getByRole('combobox', { name: 'Years of Experience' }).click();
    await page.getByText('5 years').last().click();

    await page.getByRole('spinbutton', { name: 'Number of Students Recruited' })
      .fill('67');

    await page.getByRole('textbox', { name: 'Focus Area' })
      .fill('Undergraduate admission to USA');

    await page.getByRole('spinbutton', { name: 'Success Metrics' })
      .fill('80');

    await page.getByText('Career Counseling').click();
    await page.getByRole('checkbox', { name: 'Admission Applications' }).click();
    await page.getByRole('checkbox', { name: 'Visa Processing' }).click();

    await page.getByRole('button', { name: 'Next' }).click();

    // -----------------------------
    // STEP 7: BUSINESS DETAILS
    // -----------------------------
    await page.getByRole('textbox', { name: 'Business Registration Number' })
      .fill('789012');

    await page.getByRole('combobox', { name: 'Preferred Countries' }).click();
    await page.getByText('Nepal').click();
    await page.getByText('France').click();
    await page.getByText('United States of America').click();

    await page.getByRole('checkbox', { name: 'Universities' }).click();

    await page.getByRole('textbox', { name: 'Certification Details (' })
      .fill('ISO Certified');

    // -----------------------------
    // STEP 8: FILE UPLOAD
    // -----------------------------
    console.log("📁 Uploading required credential artifacts documentation...");
    await page.getByRole('button', { name: 'Choose File' }).first().setInputFiles('fp9.pdf');
    await page.getByRole('button', { name: 'Choose File' }).nth(1).setInputFiles('fp.pdf');

    await page.getByRole('button', { name: 'Submit' }).click();
    console.log("🎉 Primary initial registration parameters submitted.");

    // -----------------------------
    // STEP 9: ADMIN PROFILE SETUP ROUTING
    // -----------------------------
   // wait after submit
await page.waitForLoadState('networkidle');

// verify success navigation
await expect(page).toHaveURL(/admin|profile|dashboard|success/i);

console.log("🎉 Signup completed, admin access verified");
// WAIT for actual form elements (IMPORTANT)
await page.getByRole('textbox', { name: 'Account Holder Name' }).waitFor();
    await page.getByRole('textbox', { name: 'Account Holder Name' }).fill('Binita Bashyal');
    await page.getByRole('textbox', { name: 'Account Number' }).fill('78653200001');
    await page.getByRole('textbox', { name: 'Bank Name' }).fill('Agriculture Development Bank');
    await page.getByRole('textbox', { name: 'Branch Name' }).fill('Kalanki');

    await page.getByRole('button', { name: 'Save' }).click();
    console.log("🎉 COMPLETE END-TO-END SIGNUP AUTOMATION LOOP EXECUTED SUCCESSFULLY WITHOUT RUNTIME CRASH LOGS!");

  } catch (err) {
    console.error("❌ THE OPERATION ENCOUNTERED AN UNEXPECTED CRASH ERROR STATE:", err.message);
  } finally {
    // Keep window context open for visual viewport review monitors checks
  }
})();
