import { test, expect } from '@playwright/test'

///AAA - Arrange, Act, Assert
///PAV - Preparar, Agir, Validar

  test('deve consultar um pedido aprovado', async ({ page }) => {       
  // Arrange
  await page.goto('http://localhost:5173/')
    // checkpoint     
  await expect(page.getByTestId('hero-section').getByRole('heading', { name: 'Velô Sprint' })).toBeVisible()
  await page.getByRole('link', { name: 'Consultar Pedido' }).click()
  // checkpoint
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido')


  // Act
  await page.getByTestId('search-order-id').fill('VLO-NCS9WW')
  await page.getByTestId('search-order-button').click()

  // Assert
  await expect(page.getByTestId('order-result-id')).toContainText('VLO-NCS9WW')
  await expect(page.getByTestId('order-result-status')).toContainText('APROVADO')


})