import Link from 'next/link';
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
} from 'react';
import { cx } from '@/lib/utils/cx';

export type ButtonVariant = 'primary' | 'secondary';

const VARIANT_CLASSES = {
  primary: 'btn--primary',
  secondary: 'btn--secondary',
} as const satisfies Record<ButtonVariant, string>;

interface ButtonStyleProps {
  variant?: ButtonVariant;
  isFullWidth?: boolean;
}

const getButtonClassName = (
  { variant = 'secondary', isFullWidth = false }: ButtonStyleProps,
  className?: string,
) => cx('btn', VARIANT_CLASSES[variant], isFullWidth && 'w-full', className);

type ButtonProps = ButtonStyleProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    isLoading?: boolean;
    loadingLabel?: string;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant,
      isFullWidth,
      isLoading = false,
      loadingLabel,
      type = 'button',
      disabled,
      className,
      children,
      ...buttonProps
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={getButtonClassName({ variant, isFullWidth }, className)}
        {...buttonProps}
      >
        {isLoading && loadingLabel ? loadingLabel : children}
      </button>
    );
  },
);

type ButtonLinkProps = ButtonStyleProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  function ButtonLink(
    { variant, isFullWidth, className, href, ...anchorProps },
    ref,
  ) {
    return (
      <Link
        ref={ref}
        href={href}
        className={getButtonClassName({ variant, isFullWidth }, className)}
        {...anchorProps}
      />
    );
  },
);
