import { useId } from 'react';
import {
  DetailList,
  DetailRow,
  DetailsDrawer,
  EmailVerificationText,
  LtrMonoText,
} from '../../../components/shared';
import { Button, StatusBadge } from '../../../components/ui';
import { formatIsoDate } from '../../../lib/format';
import type { Supplier } from '../../../types/api';
import { getSupplierActions, type SupplierActionType } from '../model/supplierRules';
import { cn } from '../../../lib/cn';
import styles from './SupplierDetailsDrawer.module.css';

export interface SupplierDetailsDrawerProps {
  open: boolean;
  supplier: Supplier | null;
  onClose: () => void;
  onAction: (supplier: Supplier, action: SupplierActionType) => void;
}

/**
 * Read-only details view displaying ONLY the fields returned in the suppliers list row.
 * Reuses shared DetailList, DetailRow, LtrMonoText, and EmailVerificationText primitives.
 */
export function SupplierDetailsDrawer({
  open,
  supplier,
  onClose,
  onAction,
}: SupplierDetailsDrawerProps) {
  const unverifiedNoteId = useId();
  const actions = supplier ? getSupplierActions(supplier) : [];
  const disabledReason = actions.find((item) => item.disabledReason)?.disabledReason;

  return (
    <DetailsDrawer
      open={open && supplier !== null}
      onClose={onClose}
      title={supplier?.companyName ?? 'تفاصيل المورد'}
      description="بيانات الحساب كما ترد في قائمة الموردين."
      footer={
        supplier ? (
          <div className={styles.footer}>
            <div className={styles.reasonSlot}>
              {disabledReason && (
                <p id={unverifiedNoteId} className={cn(styles.reason, 'type-label-sm')}>
                  {disabledReason}
                </p>
              )}
            </div>

            <div className={styles.actions}>
              <Button variant="secondary" onClick={onClose}>
                إغلاق
              </Button>
              {actions.map((item) => (
                <Button
                  key={item.action}
                  variant={item.variant}
                  disabled={item.disabled}
                  title={item.disabledReason}
                  aria-describedby={item.disabledReason ? unverifiedNoteId : undefined}
                  onClick={() => onAction(supplier, item.action)}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
        ) : undefined
      }
    >
      {supplier && (
        <DetailList>
          <DetailRow label="الحالة">
            <StatusBadge status={supplier.status} />
          </DetailRow>
          <DetailRow label="اسم الشركة">{supplier.companyName}</DetailRow>
          <DetailRow label="اسم المسؤول">{supplier.contactName}</DetailRow>
          <DetailRow label="البريد الإلكتروني">
            <LtrMonoText>{supplier.email}</LtrMonoText>
          </DetailRow>
          <DetailRow label="توثيق البريد">
            <EmailVerificationText
              verified={supplier.emailVerified}
              className="type-body-sm"
            />
          </DetailRow>
          <DetailRow label="رقم الهاتف">
            <LtrMonoText>{supplier.phone}</LtrMonoText>
          </DetailRow>
          <DetailRow label="العنوان">{supplier.address}</DetailRow>
          <DetailRow label="تاريخ التسجيل">
            <LtrMonoText>{formatIsoDate(supplier.createdAt)}</LtrMonoText>
          </DetailRow>
          <DetailRow label="المعرّف">
            <LtrMonoText breakAll className={styles.recordId}>
              {supplier.id}
            </LtrMonoText>
          </DetailRow>
        </DetailList>
      )}
    </DetailsDrawer>
  );
}
