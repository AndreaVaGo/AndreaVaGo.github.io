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

  await expect(page.getByRole('heading', { level: 2, name: /Del mostrador/ })).toBeInViewport()
  await expect(page.getByRole('article', { name: 'Tique de la tienda' })).toBeVisible()
})

test('takes you to the projects from the hero button', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Ver proyectos' }).click()

  await expect(
    page.getByRole('heading', { level: 2, name: 'Lo que he construido' }),
  ).toBeInViewport()
})

test('brings the chosen project to the front of the fan', async ({ page }) => {
  await page.goto('/')

  await menu(page).getByRole('link', { name: 'Proyectos' }).click()

  await expect(
    page.getByRole('heading', { level: 2, name: 'Lo que he construido' }),
  ).toBeInViewport()

  // Search inside the projects section (the hero has tiles with project names)
  await page.locator('#projects').getByRole('button', { name: /Goxu/ }).click()

  await expect(page.getByRole('button', { name: 'Proyecto 2 de 3' })).toHaveAttribute(
    'aria-current',
    'true',
  )
  await expect(
    page.getByRole('img', { name: 'Captura de pantalla de la app de restaurante Goxu' }),
  ).toBeVisible()
})

test('shows the contact links from the menu', async ({ page }) => {
  await page.goto('/')

  await menu(page).getByRole('link', { name: 'Contacto' }).click()

  await expect(page.getByRole('heading', { level: 2, name: /Tu empresa/ })).toBeInViewport()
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
