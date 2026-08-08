import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Chatbot from '../Chatbot';

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    return <img {...props} />;
  },
}));

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = jest.fn();

describe('Chatbot component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  it('renders chatbot toggle button', () => {
    render(<Chatbot />);
    expect(screen.getByLabelText(/open sales assistant chat/i)).toBeInTheDocument();
  });

  it('opens chat window when clicked', () => {
    render(<Chatbot />);
    const toggleButton = screen.getByLabelText(/open sales assistant chat/i);
    fireEvent.click(toggleButton);
    
    // Welcome message should appear
    expect(screen.getByText(/Hi there/i)).toBeInTheDocument();
  });

  it('sends message and displays user and bot responses', async () => {
    render(<Chatbot />);
    const toggleButton = screen.getByLabelText(/open sales assistant chat/i);
    fireEvent.click(toggleButton);
    
    const input = screen.getByPlaceholderText(/Type here/i);
    fireEvent.change(input, { target: { value: 'skip' } });
    
    // Submit the form
    fireEvent.submit(input);
    
    // User message should appear
    expect(screen.getByText('skip')).toBeInTheDocument();
    
    // Bot response should appear after timeout
    await waitFor(() => {
      expect(screen.getByText(/What kind of jewelry/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});

