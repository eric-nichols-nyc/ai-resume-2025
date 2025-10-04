import { test, expect } from '@playwright/test';

// Test user credentials
const TEST_EMAIL = 'test@example.com';
const TEST_PASSWORD = 'TestPass123';
const TEST_NAME = 'Test User';

test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Start from the landing page
    await page.goto('/');
  });

  test('should show sign-in buttons when not authenticated', async ({ page }) => {
    // Should see sign-in buttons
    await expect(page.getByText('Get Started - Sign Up')).toBeVisible();
    await expect(page.getByText('Sign In')).toBeVisible();
    
    // Should not see authenticated content
    await expect(page.getByText('Dashboard')).not.toBeVisible();
    await expect(page.getByText('Sign Out')).not.toBeVisible();
  });

  test('should open login dialog and show form', async ({ page }) => {
    // Click sign in button
    await page.getByText('Sign In').click();
    
    // Dialog should open
    await expect(page.getByText('Welcome to AI Resume')).toBeVisible();
    await expect(page.getByText('Sign in to your account')).toBeVisible();
    
    // Form fields should be visible
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByText('Forgot password?')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  });

  test('should show form validation errors', async ({ page }) => {
    // Open login dialog
    await page.getByText('Sign In').click();
    
    // Try to submit empty form
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Should show validation errors (after fields are touched)
    await page.getByLabel('Email').click();
    await page.getByLabel('Password').click();
    await page.getByLabel('Email').click(); // Focus out
    
    await expect(page.getByText('Email is required')).toBeVisible();
    
    // Test invalid email
    await page.getByLabel('Email').fill('invalid-email');
    await page.getByLabel('Password').click(); // Focus out
    await expect(page.getByText('Please enter a valid email address')).toBeVisible();
    
    // Test short password
    await page.getByLabel('Password').fill('12345');
    await page.getByLabel('Email').click(); // Focus out
    await expect(page.getByText('Password must be at least 6 characters')).toBeVisible();
  });

  test('should switch between login and signup tabs', async ({ page }) => {
    // Open login dialog
    await page.getByText('Sign In').click();
    
    // Should be on sign in tab by default
    await expect(page.getByText('Sign in to your account')).toBeVisible();
    
    // Switch to signup tab
    await page.getByText('Create Account').click();
    await expect(page.getByText('Create your account')).toBeVisible();
    await expect(page.getByLabel('Full Name')).toBeVisible();
    
    // Switch back to signin
    await page.getByRole('tab', { name: 'Sign In' }).click();
    await expect(page.getByText('Sign in to your account')).toBeVisible();
  });

  test('should show signup form validation', async ({ page }) => {
    // Open signup dialog
    await page.getByText('Get Started - Sign Up').click();
    
    // Fill invalid data
    await page.getByLabel('Full Name').fill('A'); // Too short
    await page.getByLabel('Email').fill('invalid');
    await page.getByLabel('Password').fill('weak'); // No uppercase, no number
    
    // Focus out to trigger validation
    await page.getByRole('button', { name: 'Create Account' }).click();
    
    // Should show validation errors
    await expect(page.getByText('Name must be at least 2 characters')).toBeVisible();
    await expect(page.getByText('Please enter a valid email address')).toBeVisible();
  });

  // test('should show real-time password validation', async ({ page }) => {
  //   // Open signup dialog
  //   await page.getByText('Get Started - Sign Up').click();
  //   
  //   // Fill name and email first
  //   await page.getByLabel('Full Name').fill(TEST_NAME);
  //   await page.getByLabel('Email').fill(TEST_EMAIL);
  //   
  //   // Start typing password and check real-time validation
  //   await page.getByLabel('Password').click();
  //   await page.getByLabel('Password').fill('abc'); // No uppercase, no number, too short
  //   
  //   // Should show validation indicators
  //   await expect(page.getByText('At least 6 characters')).toBeVisible();
  //   await expect(page.getByText('1 uppercase letter')).toBeVisible();
  //   await expect(page.getByText('1 number')).toBeVisible();
  //   
  //   // Add uppercase and number
  //   await page.getByLabel('Password').fill('Abc123');
  //   
  //   // Should show green checkmarks (validation passed)
  //   // Note: The checkmarks (✓) should be visible when validation passes
  // });

  // Uncomment this test if you have a test user set up in your Supabase
  /*
  test('should successfully log in with valid credentials', async ({ page }) => {
    // Open login dialog
    await page.getByText('Sign In').click();
    
    // Fill valid credentials
    await page.getByLabel('Email').fill(TEST_EMAIL);
    await page.getByLabel('Password').fill(TEST_PASSWORD);
    
    // Submit form
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Should redirect to dashboard
    await expect(page).toHaveURL('/home');
    
    // Should see dashboard content
    await expect(page.getByText('Welcome to your Resume Dashboard')).toBeVisible();
    
    // Go back to landing page
    await page.goto('/');
    
    // Should now see authenticated state
    await expect(page.getByText('Dashboard')).toBeVisible();
    await expect(page.getByText('Sign Out')).toBeVisible();
    await expect(page.getByText('Welcome back')).toBeVisible();
  });
  */

  test('should handle login errors gracefully', async ({ page }) => {
    // Open login dialog
    await page.getByText('Sign In').click();
    
    // Fill invalid credentials
    await page.getByLabel('Email').fill('nonexistent@example.com');
    await page.getByLabel('Password').fill('wrongpassword');
    
    // Submit form
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Should show error message
    await expect(page.getByText(/invalid email or password/i)).toBeVisible();
    
    // Dialog should still be open
    await expect(page.getByText('Welcome to AI Resume')).toBeVisible();
  });
});