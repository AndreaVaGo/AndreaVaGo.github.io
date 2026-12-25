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

test('scrolls to my journey from the menu', async ({ page }) => {
  await page.goto('/')

  await menu(page).getByRole('link', { name: 'Trayectoria' }).click()

  await expect(page.getByRole('heading', { level: 2, name: 'Trayectoria' })).toBeInViewport()
  await expect(page.getByText('Chill Out, 2006 – 2018')).toBeInViewport()
})

test('shows all my journey as a list for people who prefer less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.locator('#journey').getByRole('listitem')).toHaveCount(7)
  await expect(page.getByRole('heading', { level: 3, name: 'Full Stack Developer' })).toBeVisible()
})

test('shows my tools and my certificates', async ({ page }) => {
  await page.goto('/')
  const skills = page.locator('#skills')

  await skills.getByRole('heading', { name: 'Certificados' }).scrollIntoViewIfNeeded()

  await expect(skills.getByRole('listitem').filter({ hasText: 'IA con Claude' })).toBeVisible()
  await expect(skills.getByRole('heading', { level: 3 })).toHaveCount(3)
})

test('makes the letters heavier next to the mouse', async ({ page }) => {
  await page.goto('/')
  await menu(page).getByRole('link', { name: 'Contacto' }).click()
  const title = page.locator('#contact-title')
  const letters = title.locator('[data-letter]')
  const weight = (letter) => letter.evaluate((item) => Number(getComputedStyle(item).fontWeight))

  // hover() waits until the letter is still, but these letters never stop.
  // So we move the mouse ourselves, again and again until the scroll ends
  await expect
    .poll(
      async () => {
        const box = await title.boundingBox()
        await page.mouse.move(box.x + 40, box.y + box.height / 2)
        return weight(letters.first())
      },
      { timeout: 15000 },
    )
    .toBeGreaterThan(800)

  await expect.poll(() => weight(letters.last())).toBeLessThan(400)
})
