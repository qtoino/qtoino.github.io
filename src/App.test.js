import { render, screen } from '@testing-library/react';
import App from './App';

test('home page shows the name and the main navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Francisco Santos' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Projects' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Résumé' })).toBeInTheDocument();
});

test('an unknown route sends you back home instead of a blank page', () => {
  window.location.hash = '#/no-such-page';
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Francisco Santos' })).toBeInTheDocument();
  expect(window.location.hash).toBe('#/');
  window.location.hash = '';
});
