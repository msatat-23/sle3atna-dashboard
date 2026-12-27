import { type ReactNode, useId } from 'react';
import { formatIsoDate } from '../../lib/format';
import { Button, type ButtonVariant } from '../ui';
import { cn } from '../../lib/cn';
import styles from './cells.module.css';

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
      className={cn(styles.mono, 'type-mono-data', breakAll && styles.breakAll, className)}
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
        styles.verification,
        'type-label-sm',
        verified ? styles.verified : styles.unverified,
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
    <div className={styles.stack}>
      <div>
        <LtrMonoText className={styles.email}>{email}</LtrMonoText>
      </div>
      <EmailVerificationText
        verified={verified}
        verifiedLabel="بريد موثّق"
        unverifiedLabel="بريد غير موثّق"
        className={styles.block}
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
    <div className={cn(styles.stack, styles.record)}>
      <button
        type="button"
        onClick={onClick}
        className={cn(styles.recordName, 'type-body-sm')}
      >
        {label}
      </button>
      {details.length > 0 && (
        <p className={cn(styles.secondary, 'type-label-sm')}>
          {details.map((part, index) => (
            <span key={`${part}-${index}`}>
              {index > 0 && (
                <span aria-hidden="true" className={styles.separator}>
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
    <LtrMonoText className={cn(styles.nowrap, className)}>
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
    <div className={styles.actions}>
      <div className={styles.actionButtons}>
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
          className={cn(styles.reason, 'type-label-sm')}
        >
          {disabledReason}
        </p>
      )}
    </div>
  );
}
