import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { App } from 'src/App'
describe('Оповещение при вополнении задачи', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })
  it('появляется и содержит заголовок задачи', async () => {
    render(<App />)

    const input = screen.getByRole('textbox')
    const addButton = screen.getByRole('button', { name: /добавить/i })

    fireEvent.change(input, { target: { value: 'Купить молоко' } })
    fireEvent.click(addButton)

    const taskLabel = await screen.findByText('Купить молоко')
    fireEvent.click(taskLabel)

    await waitFor(() => {
      expect(screen.getByTestId('notifier')).toBeInTheDocument()
    })
    expect(screen.getByTestId('notifier')).toHaveTextContent('Купить молоко')
  })
})

it('одновременно может отображаться только одно', async () => {
  render(<App />)

  const input = screen.getByRole('textbox')
  const addButton = screen.getByRole('button', { name: /добавить/i })

  fireEvent.change(input, { target: { value: 'Задача 1' } })
  fireEvent.click(addButton)

  fireEvent.change(input, { target: { value: 'Задача 2' } })
  fireEvent.click(addButton)

  const task1 = await screen.findByText('Задача 1')
  const task2 = await screen.findByText('Задача 2')

  expect(screen.queryByTestId('notifier')).not.toBeInTheDocument()

  fireEvent.click(task1)

  await waitFor(() => {
    expect(screen.getByTestId('notifier')).toBeInTheDocument()
  })
  expect(screen.getByTestId('notifier')).toHaveTextContent('Задача 1')

  fireEvent.click(task2)

  await waitFor(() => {
    const notifiers = screen.getAllByTestId('notifier')
    expect(notifiers).toHaveLength(1)
    expect(notifiers[0]).toHaveTextContent('Задача 2')
  })
})
