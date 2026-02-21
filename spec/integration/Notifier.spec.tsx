import { render, screen } from '@testing-library/react'
import { Notifier } from 'src/components/Notifier'
import { NotifierContainer } from 'src/modules/NotifierContainer'
describe('Оповещение при вополнении задачи', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })
  it('появляется и содержит заголовок задачи', () => {
    const onClose = jest.fn()
    render(
      <Notifier
        task={'test'}
        open={true}
        onClose={onClose}
      />,
    )
    screen.getByText('test')
  })

  it.skip('одновременно может отображаться только одно', () => {
    beforeEach(() => {
      jest.clearAllMocks()
    })
    jest.mock('react-redux', () => ({
      useDispatch: jest.fn(),
      useSelector: jest.fn(),
    }))

    render(<NotifierContainer />)
  })
})
