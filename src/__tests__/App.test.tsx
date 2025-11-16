import React from 'react';
import {render, screen} from '@testing-library/react-native';
import App from '../App';

describe('App', () => {
  it('should render the app correctly', () => {
    render(<App />);

    // Verify the title is displayed
    const title = screen.getByText('React Native Starter');
    expect(title).toBeOnTheScreen();
  });

  it('should render the subtitle', () => {
    render(<App />);

    // Verify the formatted subtitle is displayed
    const subtitle = screen.getByText('Bare React Native Project');
    expect(subtitle).toBeOnTheScreen();
  });

  it('should display initial counter value', () => {
    render(<App />);

    // Verify counter starts at 0
    const counterText = screen.getByText(/Counter: 0/);
    expect(counterText).toBeOnTheScreen();
  });

  it('should have increment button', () => {
    render(<App />);

    const button = screen.getByText('Tap to Increment');
    expect(button).toBeOnTheScreen();
  });
});
