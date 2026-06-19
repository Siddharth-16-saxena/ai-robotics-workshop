import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FAQ } from '../src/components/FAQ';
import { Details } from '../src/components/Details';
import { RegistrationForm } from '../src/components/RegistrationForm';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Setup query client helper for form context wrapper
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

describe('Frontend Landing Page Components', () => {
  describe('Details Component', () => {
    it('renders detail fields correctly', () => {
      render(<Details />);
      expect(screen.getByText('Age Group')).toBeInTheDocument();
      expect(screen.getByText('8–14 Years')).toBeInTheDocument();
      expect(screen.getByText('₹2,999')).toBeInTheDocument();
      expect(screen.getByText('15 July 2026')).toBeInTheDocument();
    });
  });

  describe('FAQ Component', () => {
    it('toggles accordion on button click', async () => {
      render(<FAQ />);
      const questionButton = screen.getByRole('button', { name: /who can join\?/i });
      
      // Initially, the answer panel content is hidden/not in document
      expect(screen.queryByText(/this workshop is specifically designed/i)).not.toBeInTheDocument();

      // Click to toggle expand
      fireEvent.click(questionButton);

      // The answer should render
      expect(await screen.findByText(/this workshop is specifically designed/i)).toBeInTheDocument();
    });

    it('supports keyboard navigation via Enter or Space triggers', async () => {
      render(<FAQ />);
      const questionButton = screen.getByRole('button', { name: /who can join\?/i });

      questionButton.focus();
      expect(document.activeElement).toBe(questionButton);

      // Trigger Space key toggle
      fireEvent.keyDown(questionButton, { key: ' ', code: 'Space' });

      // Answer should render
      expect(await screen.findByText(/this workshop is specifically designed/i)).toBeInTheDocument();
    });
  });

  describe('RegistrationForm Component', () => {
    it('shows inline validation errors when submitting empty inputs', async () => {
      const queryClient = createTestQueryClient();
      render(
        <QueryClientProvider client={queryClient}>
          <RegistrationForm />
        </QueryClientProvider>
      );

      const submitButton = screen.getByRole('button', { name: /enroll now/i });
      fireEvent.click(submitButton);

      // Wait for Zod inline schema validation messages
      const nameError = await screen.findByText(/name must be at least 2 characters/i);
      const emailError = await screen.findByText(/please enter a valid email address/i);
      const phoneError = await screen.findByText(/please enter a valid 10-digit/i);

      expect(nameError).toBeInTheDocument();
      expect(emailError).toBeInTheDocument();
      expect(phoneError).toBeInTheDocument();
    });
  });
});
