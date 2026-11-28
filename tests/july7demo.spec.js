
var {test} = require('@playwright/test')


test.describe(' Group1', () => {
    
    // This hook ONLY runs for tests inside the "Authentication Group"
    test.beforeEach(async () => {
      console.log(' AUTH BEFORE_EACH: Clearing session cookies before logging in...');
    });

    test('Valid Login Test', async ({ page }) => {
      console.log('  Running: Valid Login Test');
      
    });

    test('Invalid Login Test', async ({ page }) => {
      console.log('  Running: Invalid Login Test');
      // Your invalid login checks here
    });
  });


  test.describe(' Group2', () => {
    
    // This hook ONLY runs for tests inside the "Profile Management Group"
    test.beforeEach(async ({ page }) => {
      console.log('PROFILE BEFORE_EACH: Performing pre-login mock setup...');
      // Code to bypass login or set auth tokens
    });

    test('Update Profile Picture', async ({ page }) => {
      console.log('  Running: Update Profile Picture');
    });

    test('Change Password', async ({ page }) => {
      console.log('  Running: Change Password');
    });
  });