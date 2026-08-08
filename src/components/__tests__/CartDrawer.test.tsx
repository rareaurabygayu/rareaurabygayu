import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CartDrawer from '../CartDrawer';
import { useCart } from '@/context/CartContext';

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    return <img {...props} />;
  },
}));

jest.mock('@/context/CartContext', () => ({
  useCart: jest.fn(),
}));

describe('CartDrawer component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders empty cart message when no items', () => {
    (useCart as jest.Mock).mockReturnValue({
      items: [],
      isCartOpen: true,
      setIsCartOpen: jest.fn(),
      removeFromCart: jest.fn(),
      updateQuantity: jest.fn(),
      cartTotal: 0,
      clearCart: jest.fn(),
      isCheckingOut: false,
      setIsCheckingOut: jest.fn(),
    });

    render(<CartDrawer />);
    
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  it('renders cart items and total correctly', () => {
    (useCart as jest.Mock).mockReturnValue({
      items: [
        { id: '1', name: 'Pearl Necklace', price: 100, quantity: 2, imageUrl: '/test.png' }
      ],
      isCartOpen: true,
      setIsCartOpen: jest.fn(),
      removeFromCart: jest.fn(),
      updateQuantity: jest.fn(),
      cartTotal: 200,
      clearCart: jest.fn(),
      isCheckingOut: false,
      setIsCheckingOut: jest.fn(),
    });

    render(<CartDrawer />);
    
    expect(screen.getByText('Pearl Necklace')).toBeInTheDocument();
    // Subtotal (appears twice: summary and checkout button)
    const subtotals = screen.getAllByText(/₹200/);
    expect(subtotals.length).toBeGreaterThan(0);
  });
});

