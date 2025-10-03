import { render, screen } from '@testing-library/react';
import App from './App';

test('renders button to fetch backend message', () => {
  render(<App />);

  expect(screen.getByText(/press the button to load a message from the backend./i)).toBeInTheDocument();
  expect(
    screen.getByRole('button', {
      name: /show backend message/i,
    }),
  ).toBeInTheDocument();
});
