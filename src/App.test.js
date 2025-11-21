import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

test('shows message when button is clicked', async () => {
  render(<App />);

  // Button should be there
  const buttonElement = screen.getByText(/show message/i);
  expect(buttonElement).toBeInTheDocument();

  // Message should not be there initially
  let messageElement = screen.queryByText(/hello from express backend!/i);
  expect(messageElement).not.toBeInTheDocument();

  // Click the button
  fireEvent.click(buttonElement);

  // Wait for the message to appear
  await waitFor(() => {
    messageElement = screen.getByText(/hello from express backend!/i);
    expect(messageElement).toBeInTheDocument();
  }, { timeout: 1000 });
});
