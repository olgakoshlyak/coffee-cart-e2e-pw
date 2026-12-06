import { test, expect } from "@playwright/test";
import {
  fillRegistrationForm,
  acceptTermsAndSubmit,
  openCheckout,
  fillPaymentForm,
} from "./page-actions";

test("Successful registration with valid credentials", async ({ page }) => {
  const username = `student-${Date.now()}`;
  const email = `student-${Date.now()}-${Math.random()}@example.com`;
  const password = "ValidPassword123!";

  await page.goto("/register");

  await fillRegistrationForm(page, username, email, password);
  await acceptTermsAndSubmit(page);

  await expect(page.getByTestId("nav-profile")).toBeVisible();
});

test("payment-form keeps entered Name and Email", async ({ page }) => {
  const name = "test";
  const email = "test@gmail.com";

  await page.goto("https://coffee-cart.app/");

  await openCheckout(page);
  await fillPaymentForm(page, name, email);

  await expect(page.getByLabel("Name")).toHaveValue(name);
  await expect(page.getByLabel("Email")).toHaveValue(email);
});
