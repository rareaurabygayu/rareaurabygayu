import React from 'react';
import { render } from '@testing-library/react';
import { FadeUp, FadeIn, StaggerContainer, StaggerItem, HoverCard } from '../ClientAnimator';

// Mock framer-motion so we don't have to deal with intersection observers in jsdom
jest.mock('framer-motion', () => {
  const React = require('react');
  return {
    motion: {
      div: ({ children, className }: any) => <div className={className} data-testid="motion-div">{children}</div>,
    }
  };
});

describe('ClientAnimator components', () => {
  it('FadeUp renders children correctly', () => {
    const { getByText, getByTestId } = render(<FadeUp className="test-class">Hello FadeUp</FadeUp>);
    expect(getByText('Hello FadeUp')).toBeInTheDocument();
    expect(getByTestId('motion-div')).toHaveClass('test-class');
  });

  it('FadeIn renders children correctly', () => {
    const { getByText } = render(<FadeIn>Hello FadeIn</FadeIn>);
    expect(getByText('Hello FadeIn')).toBeInTheDocument();
  });

  it('StaggerContainer renders children correctly', () => {
    const { getByText } = render(<StaggerContainer>Hello Stagger</StaggerContainer>);
    expect(getByText('Hello Stagger')).toBeInTheDocument();
  });

  it('StaggerItem renders children correctly', () => {
    const { getByText } = render(<StaggerItem>Item 1</StaggerItem>);
    expect(getByText('Item 1')).toBeInTheDocument();
  });

  it('HoverCard renders children correctly', () => {
    const { getByText } = render(<HoverCard>Hover me</HoverCard>);
    expect(getByText('Hover me')).toBeInTheDocument();
  });
});
