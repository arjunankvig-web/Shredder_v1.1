import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn((url) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(
          url.endsWith('/history')
            ? [{ date: '2025-09-10', total: 42 }]
            : { count: 7, runtimeRemaining: 90 }
        ),
    })
  );
});

test('shows live data from the API', async () => {
  render(<App />);
  expect(await screen.findByText('7')).toBeInTheDocument();
  expect(screen.getByText('90')).toBeInTheDocument();
});

test('shows the daily total in the history window', async () => {
  render(<App />);
  await screen.findByText('7');
  fireEvent.click(screen.getByText('History'));
  expect(await screen.findByText('42')).toBeInTheDocument();
});

test('emergency stop ends a running job', async () => {
  render(<App />);
  await screen.findByText('7');
  fireEvent.click(screen.getByText('Controls'));
  const start = screen.getByText('▶️');
  fireEvent.click(start);
  expect(screen.getByText('▶️')).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByText(/EMERGENCY STOP/));
  expect(screen.getByText('▶️')).toHaveAttribute('aria-pressed', 'false');
});
