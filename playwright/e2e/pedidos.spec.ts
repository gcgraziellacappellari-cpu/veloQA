import { test, expect } from '@playwright/test'
import { generateOrder } from '../support/helpers'
import { number } from 'zod'

///AAA - Arrange, Act, Assert
///PAV - Preparar, Agir, Validar

test.describe('Consulta de pedido', () => {


  test.beforeEach(async ({ page }) => {

    // Arrange
    await page.goto('http://localhost:5173/')
    // checkpoint     
    await expect(page.getByTestId('hero-section').getByRole('heading', { name: 'Velô Sprint' })).toBeVisible()
    await page.getByRole('link', { name: 'Consultar Pedido' }).click()
    // checkpoint
    await expect(page.getByRole('heading')).toContainText('Consultar Pedido')

  })


  test('deve consultar um pedido aprovado', async ({ page }) => {

    // Test Data - massa de dados - número do pedido:
    //const order = 'VLO-NCS9WW'

    const order = {
      number: 'VLO-NCS9WW',
      status: 'APROVADO',
      color: 'Glacier Blue',
      wheels: 'sport Wheels',
      customer: {
        name: 'Teste novo',
        email: 'teste@novo.com.br'
      },
      payment: 'À Vista'
    }

    // Act
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()

    await expect(page.getByTestId(`order-result-${order.number}`)).toMatchAriaSnapshot(`
      - img
      - paragraph: Pedido
      - paragraph: ${order.number}
      - status:
        - img
        - text: ${order.status}
      - img "Velô Sprint"
      - paragraph: Modelo
      - paragraph: Velô Sprint
      - paragraph: Cor
      - paragraph: ${order.color}
      - paragraph: Interior
      - paragraph: cream
      - paragraph: Rodas
      - paragraph: ${order.wheels}
      - heading "Dados do Cliente" [level=4]
      - paragraph: Nome
      - paragraph: ${order.customer.name}
      - paragraph: Email
      - paragraph: ${order.customer.email}
      - paragraph: Loja de Retirada
      - paragraph
      - paragraph: Data do Pedido
      - paragraph: /\\d+\\/\\d+\\/\\d+/
      - heading "Pagamento" [level=4]
      - paragraph: ${order.payment}
      - paragraph: /R\\$ \\d+\\.\\d+,\\d+/
      `)

    const statusbadge = page.getByRole('status').filter({ hasText: order.status })

    await expect(statusbadge).toHaveClass(/bg-green-100/)
    await expect(statusbadge).toHaveClass(/text-green-700/)

    const statusIcon = statusbadge.locator('svg')
    await expect(statusIcon).toHaveClass(/lucide-circle-check-big/)

  })

  test('deve consultar um pedido REPROVADO', async ({ page }) => {

    // Test Data - massa de dados - número do pedido:
    //const order = 'VLO-8Q9X5O'

    const order = {
      number: 'VLO-8Q9X5O',
      status: 'REPROVADO',
      color: 'Glacier Blue',
      wheels: 'aero Wheels',
      customer: {
        name: 'sdds dsds',
        email: 'dds@email.com'
      },
      payment: 'À Vista'
    }

    // Act
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()


    await expect(page.getByTestId(`order-result-${order.number}`)).toMatchAriaSnapshot(`
      - img
      - paragraph: Pedido
      - paragraph: ${order.number}
      - status:
        - img
        - text: ${order.status}
      - img "Velô Sprint"
      - paragraph: Modelo
      - paragraph: Velô Sprint
      - paragraph: Cor
      - paragraph: ${order.color}
      - paragraph: Interior
      - paragraph: cream
      - paragraph: Rodas
      - paragraph: ${order.wheels}
      - heading "Dados do Cliente" [level=4]
      - paragraph: Nome
      - paragraph: ${order.customer.name}
      - paragraph: Email
      - paragraph: ${order.customer.email}
      - paragraph: Loja de Retirada
      - paragraph
      - paragraph: Data do Pedido
      - paragraph: /\\d+\\/\\d+\\/\\d+/
      - heading "Pagamento" [level=4]
      - paragraph: ${order.payment}
      - paragraph: /R\\$ \\d+\\.\\d+,\\d+/
      `)

    const statusbadge = page.getByRole('status').filter({ hasText: order.status })

    await expect(statusbadge).toHaveClass(/bg-red-100/)
    await expect(statusbadge).toHaveClass(/text-red-700/)

    const statusIcon = statusbadge.locator('svg')
    await expect(statusIcon).toHaveClass(/lucide-circle-x/)

  })

  test('deve consultar um pedido EM ANALISE', async ({ page }) => {

    // Test Data - massa de dados - número do pedido:
    //const order = 'VLO-8Q9X5O'

    const order = {
      number: 'VLO-KL9WT4',
      status: 'EM_ANALISE',
      color: 'Lunar White',
      wheels: 'aero Wheels',
      customer: {
        name: 'Grazi testes QA',
        email: 'QA@velo.com.br'
      },
      payment: 'À Vista'
    }

    // Act
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()


    await expect(page.getByTestId(`order-result-${order.number}`)).toMatchAriaSnapshot(`
      - img
      - paragraph: Pedido
      - paragraph: ${order.number}
      - status:
        - img
        - text: ${order.status}
      - img "Velô Sprint"
      - paragraph: Modelo
      - paragraph: Velô Sprint
      - paragraph: Cor
      - paragraph: ${order.color}
      - paragraph: Interior
      - paragraph: cream
      - paragraph: Rodas
      - paragraph: ${order.wheels}
      - heading "Dados do Cliente" [level=4]
      - paragraph: Nome
      - paragraph: ${order.customer.name}
      - paragraph: Email
      - paragraph: ${order.customer.email}
      - paragraph: Loja de Retirada
      - paragraph
      - paragraph: Data do Pedido
      - paragraph: /\\d+\\/\\d+\\/\\d+/
      - heading "Pagamento" [level=4]
      - paragraph: ${order.payment}
      - paragraph: /R\\$ \\d+\\.\\d+,\\d+/
      `)


      const statusbadge = page.getByRole('status').filter({ hasText: order.status })

      await expect(statusbadge).toHaveClass(/bg-amber-100/)
      await expect(statusbadge).toHaveClass(/text-amber-700/)
  
      const statusIcon = statusbadge.locator('svg')
      await expect(statusIcon).toHaveClass(/lucide-clock/)

  })


  test('deve exibir a mensagem quando o pedido não é encontrado', async ({ page }) => {

    // Test Data - massa de dados - número do pedido:
    const order = generateOrder()

    // Act
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()

    //await expect(page.locator('#root')).toContainText('Pedido não encontrado');
    //await expect(page.locator('#root')).toContainText('Verifique o número do pedido e tente novamente');

    //const title = page.getByRole('heading', {name: 'Pedido não encontrado'})
    //await expect(title).toBeVisible()

    //const message = page.locator('p', {hasText: 'Verifique o número do pedido e tente novamente'})
    //await expect(message).toBeVisible()

    await expect(page.locator('#root')).toMatchAriaSnapshot(`
      - img
      - heading "Pedido não encontrado" [level=3]
      - paragraph: Verifique o número do pedido e tente novamente
      `)


  })

})


