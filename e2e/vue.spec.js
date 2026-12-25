import { test, expect } from '@playwright/test'

// Links inside the main menu (the hero has links with similar names)
function menu(page) {
  return page.getByRole('navigation', { name: 'Navegación principal' })
}

test('shows my name as the main heading', async ({ page }) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', { level: 1, name: 'Andrea Vallina González' }),
  ).toBeVisible()
})

test('switches the page to english', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'EN', exact: true }).click()

  await expect(page.getByRole('link', { name: 'See projects' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('scrolls to the about section from the menu', async ({ page }) => {
  await page.goto('/')

  await menu(page).getByRole('link', { name: 'Sobre mí' }).click()

  await expect(page.locator('#about').getByRole('heading', { level: 2 })).toBeInViewport()
  await expect(page.getByRole('article', { name: 'Tique de la tienda' })).toBeVisible()
})

test('takes you to the projects from the hero button', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Ver proyectos' }).click()

  await expect(page.locator('#projects').getByRole('heading', { level: 2 })).toBeInViewport()
})

test('changes the project on the laptop with the buttons', async ({ page }) => {
  await page.goto('/')
  await menu(page).getByRole('link', { name: 'Proyectos' }).click()

  const button = page.getByRole('button', { name: 'Goxu' })
  await button.click()

  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { level: 3, name: 'Goxu' })).toBeVisible()
})

test('opens the laptop without animations for people who prefer less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  const button = page.getByRole('button', { name: 'OtakuHub' })
  await button.click()

  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { level: 3, name: 'OtakuHub' })).toBeVisible()
})

test('shows the contact links from the menu', async ({ page }) => {
  await page.goto('/')

  await menu(page).getByRole('link', { name: 'Contacto' }).click()

  await expect(page.getByRole('heading', { level: 2, name: '¿Hablamos?' })).toBeInViewport()
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/andrea-vallina-gonzalez/',
  )
})

test('plays my film from the cinema ticket', async ({ page }) => {
  await page.goto('/')

  await menu(page).getByRole('link', { name: 'Mi película' }).click()
  const ticket = page.getByRole('button', { name: 'Ver la película de mi cambio' })
  await ticket.click()

  await expect(ticket).toHaveAttribute('aria-pressed', 'true')
  await expect(ticket).toContainText('Parar')
})
