import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import App from '../components/organisms/App';

const open = async () => {
  const user = userEvent.setup();
  const view = render(<App />);
  const trigger = screen.getByRole('button', { name: 'Add feedback' });
  await user.click(trigger);
  return { user, trigger, ...view };
};
const fill = async (user, name) => {
  await user.type(screen.getByLabelText('Name'), name);
  await user.type(screen.getByLabelText('Email'), 'a@example.com');
  await user.type(screen.getByLabelText('Message'), 'Hello');
  await user.click(screen.getByRole('button', { name: 'Save feedback' }));
};

describe('Accessible modal', () => {
  it('has dialog semantics, traps focus, closes on Esc and restores focus', async () => {
    const { user, trigger } = await open();
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName('Add feedback');
    const close = screen.getByRole('button', { name: 'Close dialog' });
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Save feedback' })).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(trigger).toHaveFocus();
  });
  it('closes on the close button and backdrop', async () => {
    const { user, trigger } = await open();
    await user.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(trigger);
    await user.click(screen.getByTestId('backdrop'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('blocks invalid input and marks fields', async () => {
    const { user } = await open();
    await user.type(screen.getByLabelText('Email'), 'bad');
    await user.click(screen.getByRole('button', { name: 'Save feedback' }));
    for (const label of ['Name', 'Email', 'Message']) {
      expect(screen.getByLabelText(label)).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByLabelText(label)).toHaveAccessibleDescription();
    }
    expect(screen.queryByRole('status')).toBeNull();
  });
  it('shows empty state, loading, sanitized entry and analytics log', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { user } = await open();
    expect(screen.getByText('No data found')).toBeInTheDocument();
    await fill(user, '<img src=x onerror=alert(1)><script>bad()</script>Asha');
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Saving/ })).toBeDisabled();
    expect(screen.getByLabelText('Name')).toHaveFocus();
    expect(await screen.findByText('Asha', {}, { timeout: 3000 })).toBeInTheDocument();
    expect(log).toHaveBeenCalledWith('[Analytics] User interacted with Accessible Modal Component Isolation');
    log.mockRestore();
  });
  it('has no axe violations open or closed', async () => {
    const { user, baseElement } = await open();
    const rules = { rules: { region: { enabled: false } } };
    expect(await axe(baseElement, rules)).toHaveNoViolations();
    await user.keyboard('{Escape}');
    expect(await axe(baseElement, rules)).toHaveNoViolations();
  });
});
