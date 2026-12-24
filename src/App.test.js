import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio loader with the developer name', () => {
  render(<App />);
  expect(screen.getByText(/mohanasundaram/i)).toBeInTheDocument();
});
