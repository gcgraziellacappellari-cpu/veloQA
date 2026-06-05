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
  await page.getByRole('textbox', { name: 'Número do Pedido' }).fill('VLO-NCS9WW')
  await page.getByRole('button', { name: 'Buscar Pedido' }).click()

  // Assert
  await expect(page.getByText('VLO-NCS9WW')).toBeVisible();
  await expect(page.getByTestId('order-result-VLO-NCS9WW')).toContainText('VLO-NCS9WW');
  
  await expect(page.getByText('APROVADO')).toBeVisible();
  await expect(page.getByTestId('order-result-VLO-NCS9WW')).toContainText('APROVADO');
  
  //await expect(page.getByTestId('order-result-id')).toBeVisible({timeout: 10_000})
  //await expect(page.getByTestId('order-result-id')).toContainText('VLO-NCS9WW')
  
  //await expect(page.getByTestId('order-result-status')).toBeVisible()
  //await expect(page.getByTestId('order-result-status')).toContainText('APROVADO')


})