import { colors } from './colors';

export const inputStyles = {
  base: {
    padding: '8px 12px',
    border: `1px solid ${colors.border.input}`,
    borderRadius: '6px',
    fontSize: '13px',
    backgroundColor: colors.background.input,
    color: colors.text.secondary,
    transition: 'border-color 0.2s',
    outline: 'none',
  },
  focus: {
    borderColor: colors.border.inputFocus,
  },
  blur: {
    borderColor: colors.border.input,
  },
};

export const textareaStyles = {
  ...inputStyles.base,
  fontFamily: 'inherit',
  resize: 'none',
  minHeight: '60px',
  width: '100%',
  boxSizing: 'border-box',
  lineHeight: '1.5',
};

export const selectStyles = {
  ...inputStyles.base,
  cursor: 'pointer',
};

export const labelStyles = {
  base: {
    fontSize: '12px',
    fontWeight: '500',
    color: colors.text.label,
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
};

export const nodeStyles = {
  base: {
    width: 200,
    minHeight: 80,
    border: `1px solid ${colors.border.node}`,
    borderRadius: '8px',
    backgroundColor: colors.background.card,
    padding: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    fontWeight: '600',
    fontSize: '14px',
    color: colors.text.secondary,
  },
  description: {
    fontSize: '12px',
    color: colors.text.muted,
    lineHeight: '1.4',
  },
  content: {
    fontSize: '13px',
    color: colors.text.tertiary,
    lineHeight: '1.5',
  },
};

export const cardStyles = {
  base: {
    cursor: 'grab',
    width: '70px',
    height: '60px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: '8px',
    backgroundColor: colors.background.card,
    border: `1px solid ${colors.border.default}`,
    transition: 'all 0.2s ease',
    padding: '12px 8px',
  },
  hover: {
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transform: 'translateY(-2px)',
  },
  default: {
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    transform: 'translateY(0)',
  },
  label: {
    fontSize: '12px',
    fontWeight: '500',
    color: colors.text.primary,
    textAlign: 'center',
    lineHeight: '1.2',
  },
};

export const buttonStyles = {
  primary: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: '#fff',
    backgroundColor: colors.button.primary,
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    transition: 'all 0.2s ease',
  },
  hover: {
    backgroundColor: colors.button.primaryHover,
    transform: 'translateY(-1px)',
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
  },
  disabled: {
    backgroundColor: colors.button.disabled,
    cursor: 'not-allowed',
    opacity: 0.7,
  },
};

