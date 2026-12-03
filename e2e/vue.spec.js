import { test, expect } from '@playwright/test'

test('shows my name as the main heading', async ({ page }) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', { level: 1, name: 'Andrea Vallina González' }),
  ).toBeVisible()
})

test('switches the page to english', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'EN' }).click()

  await expect(page.getByRole('link', { name: 'See projects' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('scrolls to the about section from the menu', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Sobre mí' }).click()

  await expect(page.getByRole('heading', { level: 2, name: /Del mostrador/ })).toBeInViewport()
  await expect(page.getByRole('article', { name: 'Tique de la tienda' })).toBeVisible()
})

test('takes you to the projects from the hero button', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Ver proyectos' }).click()

  await expect(page.getByRole('heading', { level: 2, name: 'Paradas destacadas' })).toBeInViewport()
})

test('shows the featured projects from the menu', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Proyectos' }).click()

  await expect(page.getByRole('heading', { level: 2, name: 'Paradas destacadas' })).toBeInViewport()
  await expect(page.getByRole('heading', { level: 3, name: 'Acompáñame' })).toBeVisible()
  await expect(
    page.getByRole('img', { name: 'Captura de pantalla de la app Acompáñame' }),
  ).toBeVisible()
})

test('shows the contact links from the menu', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Contacto' }).click()

  await expect(page.getByRole('heading', { level: 2, name: /Tu empresa/ })).toBeInViewport()
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/andrea-vallina-gonzalez/',
  )
})
