import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PublicHome from '../pages/PublicHome';

vi.mock('@emailjs/browser', () => ({
  default: {
    send: vi.fn(() => Promise.resolve({ status: 200 })),
  },
}));

describe('PublicHome Component', () => {
  it('renders hero section immediately with grain, background text, and portrait without step controls', () => {
    render(<PublicHome />);
    expect(
      screen.getByRole('heading', { name: /Full-stack web apps built for real operations/i })
    ).toBeInTheDocument();
    expect(screen.getByAltText(/Firaol Bayisa/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Replay/i })).not.toBeInTheDocument();
  });

  it('renders about and all six skill categories', () => {
    render(<PublicHome />);
    expect(screen.getByRole('heading', { name: /About my work/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Technical Skills/i)).toBeInTheDocument();
    expect(screen.getByText(/Frontend Development/i)).toBeInTheDocument();
    expect(screen.getByText(/Backend Development/i)).toBeInTheDocument();
    expect(screen.getByText(/Database Design/i)).toBeInTheDocument();
    expect(screen.getByText(/MLOps & Production/i)).toBeInTheDocument();
    expect(screen.getByText(/Mobile App Development/i)).toBeInTheDocument();
    expect(screen.getByText(/DevOps & Testing/i)).toBeInTheDocument();
  });

  it('renders the three live project showcase boxes', () => {
    render(<PublicHome />);
    expect(screen.getByRole('heading', { name: /Projects/i })).toBeInTheDocument();
    expect(screen.getByText(/OSTA Internship Platform/i)).toBeInTheDocument();
    expect(screen.getByText(/Clinic Management System/i)).toBeInTheDocument();
    expect(screen.getByText(/360 Bladez Barbershop/i)).toBeInTheDocument();

    expect(screen.getByTitle(/OSTA Internship Platform Interactive Live Demo/i)).toHaveAttribute(
      'src',
      'https://osta-gold.vercel.app/'
    );
    expect(screen.getByTitle(/Clinic Management System Interactive Live Demo/i)).toHaveAttribute(
      'src',
      'https://clinic-management-system-ten-delta.vercel.app/'
    );
    expect(screen.getByTitle(/360 Bladez Barbershop Interactive Live Demo/i)).toHaveAttribute(
      'src',
      'https://360-bladez.vercel.app/'
    );
  });

  it('opens and closes fullscreen demo modal', async () => {
    render(<PublicHome />);
    const expandBtn = screen.getByRole('button', { name: /Expand OSTA Internship Platform live demo/i });
    await userEvent.click(expandBtn);

    expect(
      screen.getByRole('dialog', { name: /OSTA Internship Platform Fullscreen Live Demo/i })
    ).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: /Close fullscreen preview/i });
    await userEvent.click(closeBtn);

    expect(
      screen.queryByRole('dialog', { name: /OSTA Internship Platform Fullscreen Live Demo/i })
    ).not.toBeInTheDocument();
  });

  it('renders experience and contact sections', () => {
    render(<PublicHome />);
    expect(screen.getByRole('heading', { name: /Work & Capstone/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Get in touch/i })).toBeInTheDocument();
  });

  it('submits contact form successfully', async () => {
    render(<PublicHome />);

    await userEvent.type(screen.getByLabelText(/Name/i), 'Test User');
    await userEvent.type(screen.getByLabelText(/Email/i), 'test@example.com');
    await userEvent.type(screen.getByLabelText(/Message/i), 'Test message');

    await userEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByText(/Message Sent!/i)).toBeInTheDocument();
    });
  });
});
