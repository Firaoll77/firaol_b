import { test, expect } from '@playwright/test';

test.describe('Homepage Integration Tests', () => {
  test('loads homepage successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Firaol Bayisa/i);
  });

  test('displays hero section with headline', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: /Full-stack web apps built for real operations/i })
    ).toBeVisible();
  });

  test('displays about and stack section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page.getByRole('heading', { name: /About my work/i })).toBeVisible();
    await expect(page.getByLabel(/Technical Skills/i)).toBeVisible();
  });

  test('displays projects live showcase section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Projects' }).click();
    await expect(page.getByText(/OSTA Internship Platform/i)).toBeVisible();
    await expect(page.getByText(/Clinic Management System/i)).toBeVisible();
    await expect(page.getByText(/360 Bladez Barbershop/i)).toBeVisible();
    await expect(page.getByTitle(/OSTA Internship Platform Interactive Live Demo/i)).toBeVisible();
    await expect(page.getByTitle(/Clinic Management System Interactive Live Demo/i)).toBeVisible();
    await expect(page.getByTitle(/360 Bladez Barbershop Interactive Live Demo/i)).toBeVisible();
  });

  test('displays experience section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Experience' }).click();
    await expect(page.getByText(/Full-Stack & Mobile App Developer/i)).toBeVisible();
  });

  test('displays contact section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page.getByText(/firaolbayisa420@gmail.com/i)).toBeVisible();
    await expect(page.getByText(/\+251-96-771-0870/i)).toBeVisible();
  });

  test('navigates to contact via hero button', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /^Contact$/i }).first().click();
    await expect(page.getByRole('heading', { name: /Get in touch/i })).toBeVisible();
  });

  test('navigates to projects via hero button', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Explore Live Demos/i }).click();
    await expect(page.getByRole('heading', { name: /Projects/i })).toBeVisible();
  });

  test('contact form validation', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();

    const submitButton = page.getByRole('button', { name: /Send Message/i });
    await submitButton.click();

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
  });

  test('social links are present', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Contact' }).click();

    await expect(page.getByRole('link', { name: /GitHub/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Telegram/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Instagram/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /LinkedIn/i })).toBeVisible();
  });

  test('responsive design - mobile view', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /Full-stack web apps built for real operations/i })
    ).toBeVisible();
    await expect(page.getByRole('navigation')).toBeVisible();
  });
});
