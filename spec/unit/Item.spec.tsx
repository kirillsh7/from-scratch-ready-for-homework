import { fireEvent, render, screen } from '@testing-library/react'
import { Item } from 'src/components/Item'

afterEach(() => {
  jest.clearAllMocks()
})

describe('Элемент списка задач', () => {
  const onDelete = jest.fn()
  const onToggle = jest.fn()
  const longHeader = 'Если засветы не слишком сильные '
  const data = {
    id: '1',
    done: false,
    header: longHeader,
  }

  it('нельзя удалять невыполненные задачи', () => {
    render(
      <Item
        {...data}
        onDelete={onDelete}
        onToggle={onToggle}
      />,
    )
    const checkbox = screen.getByRole('checkbox')
    const deleteButton = screen.getByRole('button')

    expect(checkbox).not.toBeChecked()
    expect(deleteButton).toBeDisabled()
  })

  it('название не должно быть пустым', () => {
    render(
      <Item
        {...data}
        onDelete={onDelete}
        onToggle={onToggle}
      />,
    )
    const label = screen.getByTestId('task-label')
    expect(label).not.toBeEmptyDOMElement()
  })

  it('название не должно быть больше 32 символов', () => {
    render(
      <Item
        {...data}
        onDelete={onDelete}
        onToggle={onToggle}
      />,
    )

    const label = screen.getByTestId('task-label').textContent

    expect(label).toBeShorterThan(32)
  })
  it('Чекбокс меняет значение', async () => {
    const { rerender } = render(
      <Item
        {...data}
        onToggle={onToggle}
        onDelete={onDelete}
      />,
    )
    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)

    expect(onToggle).toHaveBeenCalledTimes(1)
    expect(onToggle).toHaveBeenCalledWith('1')

    rerender(
      <Item
        {...data}
        done={true}
        onToggle={onToggle}
        onDelete={onDelete}
      />,
    )

    expect(checkbox).toBeChecked()
  })
  it('Удаление при завершенной задачи ', async () => {
    render(
      <Item
        header={longHeader}
        id={'1'}
        done={true}
        onToggle={onToggle}
        onDelete={onDelete}
      />,
    )
    const deleteButton = screen.getByRole('button')

    expect(deleteButton).toBeEnabled()

    fireEvent.click(deleteButton)

    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledWith('1')
  })
})
