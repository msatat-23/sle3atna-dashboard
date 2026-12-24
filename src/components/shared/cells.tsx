import { type ReactNode, useId } from 'react';
import { formatIsoDate } from '../../lib/format';
import { Button, type ButtonVariant, cn } from '../ui';

export interface LtrMonoTextProps {
  children: ReactNode;
  className?: string;
  breakAll?: boolean;
}

/**
 * Renders LTR monospace data (emails, phones, UUIDs, dates) while preserving
 * the surrounding RTL container's text alignment (start on desktop, end on mobile).
 */
export function LtrMonoText({ children, className, breakAll = false }: LtrMonoTextProps) {
  return (
    <span
      dir="ltr"
      className={cn(
        'type-mono-data inline-block',
        breakAll && 'break-all',
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface EmailVerificationTextProps {
  verified: boolean;
  verifiedLabel?: string;
  unverifiedLabel?: string;
  className?: string;
}

/**
 * Quiet unboxed label indicating email verification status (no pill enclosure).
 */
export function EmailVerificationText({
  verified,
  verifiedLabel = 'موثّق',
  unverifiedLabel = 'غير موثّق',
  className,
}: EmailVerificationTextProps) {
  return (
    <span
      className={cn(
        'type-label-sm whitespace-nowrap',
        verified ? 'text-status-success-text' : 'text-status-warning-text',
        className,
      )}
    >
      {verified ? verifiedLabel : unverifiedLabel}
    </span>
  );
}

export interface EmailWithVerificationCellProps {
  email: string;
  verified: boolean;
}

/**
 * Stacked email + verification note cell for tables that combine both fields.
 */
export function EmailWithVerificationCell({
  email,
  verified,
}: EmailWithVerificationCellProps) {
  return (
    <div className="space-y-0.5">
      <div>
        <LtrMonoText className="text-ink-primary">{email}</LtrMonoText>
      </div>
      <EmailVerificationText
        verified={verified}
        verifiedLabel="بريد موثّق"
        unverifiedLabel="بريد غير موثّق"
        className="block"
      />
    </div>
  );
}

export interface RecordNameButtonProps {
  label: string;
  onClick: () => void;
  secondary?: readonly string[];
}

/**
 * Accessible row title button that opens a record's details drawer or dialog.
 */
export function RecordNameButton({
  label,
  onClick,
  secondary,
}: RecordNameButtonProps) {
  const details = secondary?.filter(Boolean) ?? [];

  return (
    <div className="space-y-0.5 min-w-0">
      <button
        type="button"
        onClick={onClick}
        className="text-start type-body-sm text-ink-primary hover:text-action-accent hover:underline cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded-sm"
      >
        {label}
      </button>
      {details.length > 0 && (
        <p className="type-label-sm text-ink-muted">
          {details.map((part, index) => (
            <span key={`${part}-${index}`}>
              {index > 0 && (
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
              )}
              <span>{part}</span>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

export interface DateCellProps {
  isoDate: string;
  className?: string;
}

export function DateCell({ isoDate, className }: DateCellProps) {
  return (
    <LtrMonoText className={cn('whitespace-nowrap', className)}>
      {formatIsoDate(isoDate)}
    </LtrMonoText>
  );
}

export interface RowActionItem {
  key: string;
  label: string;
  variant: ButtonVariant;
  disabled?: boolean;
  disabledReason?: string;
  onClick: () => void;
}

export interface ActionRowProps {
  actions: readonly RowActionItem[];
  /** Name of the row's record, announced with each button by screen readers. */
  subject: string;
}

/**
 * Standard table/card action cell with optional visible explanation for disabled actions.
 */
export function ActionRow({ actions, subject }: ActionRowProps) {
  // useId: the table and the mobile cards both render this cell.
  const reasonId = useId();
  const disabledReason = actions.find((item) => item.disabledReason)?.disabledReason;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-end xl:justify-start gap-2">
        {actions.map((item) => (
          <Button
            key={item.key}
            variant={item.variant}
            size="sm"
            disabled={item.disabled}
            title={item.disabledReason}
            aria-label={`${item.label}: ${subject}`}
            aria-describedby={item.disabledReason ? reasonId : undefined}
            onClick={item.onClick}
          >
            {item.label}
          </Button>
        ))}
      </div>
      {disabledReason && (
        <p
          id={reasonId}
          className="type-label-sm text-status-warning-text max-w-52 xl:text-start text-end"
        >
          {disabledReason}
        </p>
      )}
    </div>
  );
}
