import type { Page } from "@playwright/test";

// ---------- Auth app: реєстрація ----------

// Об'єднує заповнення username, email, password та confirm password
export async function fillRegistrationForm(
  page: Page,
  username: string,
  email: string,
  password: string,
): Promise<void> {
  await page.getByLabel(/username/i).fill(username);
  await page.getByLabel(/email/i).fill(email);
  await page.getByTestId("auth-password").fill(password);
  await page.getByTestId("register-confirm-password").fill(password);
}

// Погодження з умовами та надсилання форми
export async function acceptTermsAndSubmit(page: Page): Promise<void> {
  await page.getByTestId("register-terms").check();
  await page.getByTestId("auth-submit").click();
}

// ---------- Coffee cart: форма оплати ----------

export async function openCheckout(page: Page): Promise<void> {
  await page.locator('[data-test="checkout"]').click();
}

// Об'єднує заповнення Name та Email у формі оплати
export async function fillPaymentForm(
  page: Page,
  name: string,
  email: string,
): Promise<void> {
  await page.getByRole("textbox", { name: "Name" }).fill(name);
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill(email);
}
