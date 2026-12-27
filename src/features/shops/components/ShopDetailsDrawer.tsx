import {
  DetailList,
  DetailRow,
  DetailsDrawer,
  EmailVerificationText,
  LtrMonoText,
} from '../../../components/shared';
import { Button, StatusBadge } from '../../../components/ui';
import { formatIsoDate } from '../../../lib/format';
import type { Shop } from '../../../types/api';
import { getShopAction, type ShopActionType } from '../model/shopRules';
import styles from './ShopDetailsDrawer.module.css';

export interface ShopDetailsDrawerProps {
  open: boolean;
  shop: Shop | null;
  onClose: () => void;
  onAction: (shop: Shop, action: ShopActionType) => void;
}

/**
 * Read-only slide-in details drawer displaying ONLY the fields returned in the shops list row.
 */
export function ShopDetailsDrawer({
  open,
  shop,
  onClose,
  onAction,
}: ShopDetailsDrawerProps) {
  const actionSpec = shop ? getShopAction(shop) : null;

  return (
    <DetailsDrawer
      open={open && shop !== null}
      onClose={onClose}
      title={shop?.shopName ?? 'تفاصيل المتجر'}
      description="بيانات الحساب كما ترد في قائمة المتاجر."
      footer={
        shop && actionSpec ? (
          <div className={styles.actions}>
            <Button variant="secondary" onClick={onClose}>
              إغلاق
            </Button>
            <Button
              variant={actionSpec.variant}
              onClick={() => onAction(shop, actionSpec.action)}
            >
              {actionSpec.label}
            </Button>
          </div>
        ) : undefined
      }
    >
      {shop && (
        <DetailList>
          <DetailRow label="الحالة">
            <StatusBadge status={shop.status} />
          </DetailRow>
          <DetailRow label="اسم المتجر">{shop.shopName}</DetailRow>
          <DetailRow label="اسم المالك">{shop.ownerName}</DetailRow>
          <DetailRow label="البريد الإلكتروني">
            <LtrMonoText>{shop.email}</LtrMonoText>
          </DetailRow>
          <DetailRow label="توثيق البريد">
            <EmailVerificationText
              verified={shop.emailVerified}
              className="type-body-sm"
            />
          </DetailRow>
          <DetailRow label="رقم الهاتف">
            <LtrMonoText>{shop.phone}</LtrMonoText>
          </DetailRow>
          <DetailRow label="العنوان">{shop.address}</DetailRow>
          <DetailRow label="تاريخ التسجيل">
            <LtrMonoText>{formatIsoDate(shop.createdAt)}</LtrMonoText>
          </DetailRow>
          <DetailRow label="المعرّف">
            <LtrMonoText breakAll className={styles.recordId}>
              {shop.id}
            </LtrMonoText>
          </DetailRow>
        </DetailList>
      )}
    </DetailsDrawer>
  );
}
