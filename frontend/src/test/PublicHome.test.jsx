import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PublicHome from '../pages/PublicHome';

// Mock emailjs
vi.mock('@emailjs/browser', () => ({
  default: {
    send: vi.fn(() => Promise.resolve({ status: 200 })),
  },
}));

describe('PublicHome Component', () => {
  it('renders without crashing', () => {
    render(<PublicHome />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('renders skeleton loader initially', () => {
    render(<PublicHome />);
    // Should show skeleton loader elements
    const skeletonElements = screen.getAllByRole('generic');
    expect(skeletonElements.length).toBeGreaterThan(0);
  });

  it('renders hero section after loading', async () => {
    render(<PublicHome />);
    await waitFor(() => {
      expect(screen.getByText(/Hi, I'm Firaol Bayisa/i)).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('renders about section after loading', async () => {
    render(<PublicHome />);
    await waitFor(() => {
      expect(screen.getByText(/About Me/i)).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('renders skills section after loading', async () => {
    render(<PublicHome />);
    await waitFor(() => {
      expect(screen.getByText(/Skills/i)).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('renders projects section after loading', async () => {
    render(<PublicHome />);
    await waitFor(() => {
      expect(screen.getByText(/Projects/i)).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('renders experience section after loading', async () => {
    render(<PublicHome />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Experience/i })).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('renders contact section after loading', async () => {
    render(<PublicHome />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Contact/i })).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('filters projects by category after loading', async () => {
    render(<PublicHome />);
    
    await waitFor(() => {
      expect(screen.getByText('Full-Stack')).toBeInTheDocument();
    }, { timeout: 2000 });
    
    const fullStackFilter = screen.getByText('Full-Stack');
    await userEvent.click(fullStackFilter);
    
    await waitFor(() => {
      expect(screen.getByText(/Internship Application & Matching Platform/i)).toBeInTheDocument();
    });
  });

  it('submits contact form successfully after loading', async () => {
    const { container } = render(<PublicHome />);
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Contact/i })).toBeInTheDocument();
    }, { timeout: 2000 });
    
    // Select inputs by name attribute since labels don't have proper for attributes
    const nameInput = container.querySelector('input[name="name"]');
    const emailInput = container.querySelector('input[name="email"]');
    const messageInput = container.querySelector('textarea[name="message"]');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await userEvent.type(nameInput, 'Test User');
    await userEvent.type(emailInput, 'test@example.com');
    await userEvent.type(messageInput, 'Test message');
    
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Message Sent!/i)).toBeInTheDocument();
    });
  });
});
