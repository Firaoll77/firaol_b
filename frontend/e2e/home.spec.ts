import { test, expect } from '@playwright/test';

test.describe('Homepage Integration Tests', () => {
  test('loads homepage successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Vite \+ React/i);
  });

  test('displays hero section with name', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(/Hi, I'm Firaol Bayisa/i)).toBeVisible();
  });

  test('displays about section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page.getByText(/About Me/i)).toBeVisible();
  });

  test('displays skills section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Skills' }).click();
    await expect(page.getByText(/Frontend Development/i)).toBeVisible();
    await expect(page.getByText(/Backend Development/i)).toBeVisible();
  });

  test('displays projects section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Projects' }).click();
    await expect(page.getByText(/Regional Weather Prediction System/i)).toBeVisible();
  });

  test('filters projects by category', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Projects' }).click();
    
    await page.getByRole('button', { name: 'Full-Stack' }).click();
    await expect(page.getByText(/Internship Application & Matching Platform/i)).toBeVisible();
    
    await page.getByRole('button', { name: 'Machine Learning' }).click();
    await expect(page.getByText(/Regional Weather Prediction System/i)).toBeVisible();
  });

  test('displays experience section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Experience' }).click();
    await expect(page.getByText(/Full-Stack & Mobile app Developer/i)).toBeVisible();
  });

  test('displays contact section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page.getByText(/firaolbayisa420@gmail.com/i)).toBeVisible();
    await expect(page.getByText(/\+251-96-771-0870/i)).toBeVisible();
  });

  test('navigates to contact via hero button', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Contact Me/i }).click();
    await expect(page.getByText(/Contact/i)).toBeVisible();
  });

  test('navigates to projects via hero button', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /View My Work/i }).click();
    await expect(page.getByText(/Projects/i)).toBeVisible();
  });

  test('contact form validation', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();
    
    const submitButton = page.getByRole('button', { name: /Send Message/i });
    await submitButton.click();
    
    // Check that required fields show validation
    const nameInput = page.getByLabel(/Name/i);
    await expect(nameInput).toBeFocused();
  });

  test('contact form submission', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();
    
    await page.getByLabel(/Name/i).fill('Test User');
    await page.getByLabel(/Email/i).fill('test@example.com');
    await page.getByLabel(/Subject/i).fill('Test Subject');
    await page.getByLabel(/Message/i).fill('Test message content');
    
    await page.getByRole('button', { name: /Send Message/i }).click();
    
    // Note: This test may fail if EmailJS is not properly configured
    // In a real scenario, you might want to mock the EmailJS call
  });

  test('social links are present', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();
    
    await expect(page.getByRole('link', { name: /GitHub/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Telegram/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Instagram/i }).toBeVisible();
    await expect(page.getByRole('link', { name: /LinkedIn/i }).toBeVisible();
  });

  test('responsive design - mobile view', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    await expect(page.getByText(/Hi, I'm Firaol Bayisa/i)).toBeVisible();
    await expect(page.getByRole('navigation')).toBeVisible();
  });
});
