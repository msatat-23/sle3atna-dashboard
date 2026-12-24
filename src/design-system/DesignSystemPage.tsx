import { useState } from 'react';
import {
  Button,
  Card,
  CheckIcon,
  ConfirmDialog,
  Dialog,
  EmptyState,
  ErrorState,
  Input,
  OtpInput,
  Pagination,
  PasswordInput,
  RefreshIcon,
  Select,
  Skeleton,
  SkeletonLines,
  StatCard,
  StatusBadge,
  type StatusKind,
  Table,
  type TableColumn,
  Tabs,
  ToastCard,
  useToast,
} from '../components/ui';

interface SampleRow {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  status: StatusKind;
}

const sampleRows: readonly SampleRow[] = [
  {
    id: 'row-1',
    companyName: 'شركة النور للتجارة',
    contactName: 'عمر حداد',
    email: 'owner@alnoor.example',
    phone: '+963900000001',
    status: 'PENDING',
  },
  {
    id: 'row-2',
    companyName: 'مؤسسة الشام الغذائية',
    contactName: 'لينا صالح',
    email: 'sales@alsham.example',
    phone: '+963900000002',
    status: 'ACTIVE',
  },
  {
    id: 'row-3',
    companyName: 'متجر الوفاء للجملة',
    contactName: 'خالد منصور',
    email: 'info@alwafa.example',
    phone: '+963900000003',
    status: 'SUSPENDED',
  },
  {
    id: 'row-4',
    companyName: 'دار الشرق للتوريدات',
    contactName: 'سارة علي',
    email: 'contact@alsharq.example',
    phone: '+963900000004',
    status: 'REJECTED',
  },
];

function SectionHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-border-default pb-4 space-y-1">
      <h2 className="type-heading-lg text-ink-primary">
        {number}. {title}
      </h2>
      <p className="type-body-md text-ink-secondary">{description}</p>
    </div>
  );
}

export function DesignSystemPage() {
  const toast = useToast();

  // Form states
  const [email, setEmail] = useState('sara@example.com');
  const [password, setPassword] = useState('sel3atna123');
  const [otp, setOtp] = useState('1234');
  const [role, setRole] = useState('PENDING');

  // Tabs state
  const [supplierTab, setSupplierTab] = useState('PENDING');
  const [viewModeTab, setViewModeTab] = useState('populated');

  // Table & Pagination state
  const [page, setPage] = useState(1);

  // Dialog states
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  // Error retry state
  const [retrying, setRetrying] = useState(false);

  const columns: readonly TableColumn<SampleRow>[] = [
    {
      key: 'company',
      header: 'الشركة',
      render: (row) => (
        <div className="space-y-0.5">
          <p className="type-body-sm text-ink-primary">{row.companyName}</p>
          <p className="type-label-sm text-ink-muted md:hidden">{row.contactName}</p>
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'المسؤول',
      hideOnMobile: true,
      render: (row) => <span className="text-ink-secondary">{row.contactName}</span>,
    },
    {
      key: 'email',
      header: 'البريد الإلكتروني',
      dir: 'ltr',
      render: (row) => <span className="text-ink-secondary">{row.email}</span>,
    },
    {
      key: 'phone',
      header: 'الهاتف',
      dir: 'ltr',
      render: (row) => <span className="text-ink-secondary">{row.phone}</span>,
    },
    {
      key: 'status',
      header: 'الحالة',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'إجراء',
      align: 'end',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            toast.push({
              variant: 'info',
              title: `معاينة ${row.companyName}`,
              description: row.email,
            })
          }
        >
          تفاصيل
        </Button>
      ),
    },
  ];

  const handleConfirm = () => {
    setConfirmLoading(true);
    window.setTimeout(() => {
      setConfirmLoading(false);
      setConfirmOpen(false);
      toast.push({
        variant: 'success',
        title: 'تم إيقاف الحساب مؤقتًا',
        description: 'تم إنهاء جميع الجلسات النشطة للحساب.',
      });
    }, 800);
  };

  const handleRetry = () => {
    setRetrying(true);
    window.setTimeout(() => {
      setRetrying(false);
      toast.push({
        variant: 'success',
        title: 'تم إعادة المحاولة بنجاح',
      });
    }, 700);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col">
      <header className="sticky top-0 z-20 bg-surface border-b border-border-default">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a href="#top" className="type-heading-md text-ink-primary whitespace-nowrap shrink-0">
            سلعتنا
          </a>

          <nav
            aria-label="أقسام المكونات"
            className="hidden md:flex items-center gap-6 type-body-sm text-ink-secondary"
          >
            <a href="#actions" className="hover:text-ink-primary whitespace-nowrap shrink-0">
              الأزرار
            </a>
            <a href="#forms" className="hover:text-ink-primary whitespace-nowrap shrink-0">
              الحقول
            </a>
            <a href="#data" className="hover:text-ink-primary whitespace-nowrap shrink-0">
              البيانات
            </a>
            <a href="#feedback" className="hover:text-ink-primary whitespace-nowrap shrink-0">
              التفاعل
            </a>
          </nav>

          <Button
            variant="accent"
            size="sm"
            onClick={() =>
              toast.push({
                variant: 'success',
                title: 'تم اختبار الإشعار',
                description: 'الإشعارات تستخدم aria-live لدعم قارئات الشاشة.',
              })
            }
          >
            إشعار تجريبي
          </Button>
        </div>
      </header>

      <main
        id="top"
        className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-14"
      >
        <section className="space-y-2 max-w-2xl">
          <p className="type-label-sm text-action-accent">صفحة مؤقتة · /design-system</p>
          <h1 className="type-display-lg text-ink-primary">المكونات الأساسية للواجهة</h1>
          <p className="type-body-md text-ink-secondary">
            جميع المكونات مبنية يدويًا بـ React وTypeScript وTailwind باستخدام متغيرات CSS
            الخاصة بسلعتنا فقط، وباتجاه RTL افتراضي ودعم كامل للوحة المفاتيح.
          </p>
        </section>

        {/* 1. Buttons */}
        <section id="actions" className="scroll-mt-24 space-y-6">
          <SectionHeading
            number="01"
            title="الأزرار (Button)"
            description="الأنماط والأحجام وحالات التحميل والتعطيل."
          />

          <Card padding="lg" className="space-y-6">
            <div className="space-y-2.5">
              <p className="type-label-sm text-ink-muted">الأنماط</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">اعتماد أساسي</Button>
                <Button variant="accent" startIcon={<CheckIcon className="w-4 h-4" />}>
                  موافقة على المورد
                </Button>
                <Button variant="secondary">إلغاء</Button>
                <Button variant="danger">إيقاف الحساب</Button>
                <Button variant="ghost">عرض التفاصيل</Button>
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-border-subtle">
              <p className="type-label-sm text-ink-muted">الأحجام والحالات</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">صغير</Button>
                <Button size="md">متوسط</Button>
                <Button size="lg">كبير</Button>
                <Button loading>جاري الإرسال</Button>
                <Button disabled>معطّل</Button>
                <Button variant="secondary" startIcon={<RefreshIcon className="w-4 h-4" />}>
                  تحديث
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* 2. Form Inputs */}
        <section id="forms" className="scroll-mt-24 space-y-6">
          <SectionHeading
            number="02"
            title="الحقول والاختيارات (Input, PasswordInput, OtpInput, Select)"
            description="تسميات ورسائل خطأ مرتبطة دلاليًا بالحقول، مع إبقاء البريد ورمز التحقق باتجاه LTR."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card padding="lg" className="space-y-5">
              <Input
                label="البريد الإلكتروني"
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                hint="يبقى البريد الإلكتروني باتجاه من اليسار لليمين."
              />

              <Input
                label="اسم الشركة"
                placeholder="مثال: شركة النور للتجارة"
                error="يرجى إدخال اسم الشركة مكوّن من حرفين على الأقل."
              />

              <Input
                label="حقل معطّل"
                value="غير قابل للتعديل"
                disabled
                hint="تظهر القيم المقروءة فقط بهذه الحالة."
              />
            </Card>

            <Card padding="lg" className="space-y-5">
              <PasswordInput
                label="كلمة المرور"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                hint="اضغط على الأيقونة لإظهار أو إخفاء كلمة المرور."
              />

              <Select
                label="حالة الحساب"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                options={[
                  { value: 'PENDING', label: 'قيد المراجعة' },
                  { value: 'ACTIVE', label: 'نشط' },
                  { value: 'SUSPENDED', label: 'موقوف' },
                  { value: 'REJECTED', label: 'مرفوض' },
                ]}
                hint="عنصر <select> الأصلي لدعم لوحة المفاتيح والجوال."
              />

              <Select
                label="التصنيف الرئيسي (حالة خطأ)"
                placeholder="اختر التصنيف"
                defaultValue=""
                required
                error="يرجى اختيار تصنيف رئيسي."
                options={[
                  { value: 'beverages', label: 'المشروبات' },
                  { value: 'groceries', label: 'المواد الغذائية' },
                ]}
              />
            </Card>
          </div>

          <Card padding="lg" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <OtpInput
                label="رمز التحقق (6 أرقام — LTR)"
                value={otp}
                onChange={setOtp}
                required
                hint={`القيمة الحالية: ${otp || '—'} · يدعم اللصق والأسهم وزر الحذف Backspace.`}
              />

              <OtpInput
                label="رمز التحقق (حالة خطأ)"
                value="91"
                onChange={() => {}}
                error="رمز التحقق غير صحيح أو منتهي الصلاحية."
              />
            </div>
          </Card>
        </section>

        {/* 3. Navigation Tabs */}
        <section className="space-y-6">
          <SectionHeading
            number="03"
            title="التبويبات (Tabs)"
            description="تدعم الأسهم في لوحة المفاتيح بعكس الاتجاه في RTL (السهم الأيسر ينتقل للتبويب التالي، والأيمن للسابق)."
          />

          <Card padding="lg" className="space-y-8">
            <Tabs
              ariaLabel="تصفية الموردين حسب الحالة"
              value={supplierTab}
              onValueChange={setSupplierTab}
              items={[
                {
                  id: 'PENDING',
                  label: 'قيد المراجعة',
                  count: 14,
                  content: (
                    <p className="type-body-sm text-ink-secondary">
                      يعرض هذا التبويب الموردين بانتظار المراجعة والاعتماد.
                    </p>
                  ),
                },
                {
                  id: 'ACTIVE',
                  label: 'نشط',
                  count: 128,
                  content: (
                    <p className="type-body-sm text-ink-secondary">
                      يعرض هذا التبويب الموردين المعتمدين والنشطين حاليًا.
                    </p>
                  ),
                },
                {
                  id: 'SUSPENDED',
                  label: 'موقوف',
                  count: 6,
                  content: (
                    <p className="type-body-sm text-ink-secondary">
                      يعرض هذا التبويب الحسابات الموقوفة مؤقتًا مع خيار إعادة التفعيل.
                    </p>
                  ),
                },
                {
                  id: 'REJECTED',
                  label: 'مرفوض',
                  count: 3,
                  content: (
                    <p className="type-body-sm text-ink-secondary">
                      يعرض هذا التبويب الطلبات المرفوضة.
                    </p>
                  ),
                },
              ]}
            />

            <div className="pt-4 border-t border-border-subtle space-y-3">
              <p className="type-label-sm text-ink-muted">النمط المقطّع (Segmented)</p>
              <Tabs
                ariaLabel="معاينة حالة الجدول"
                variant="segmented"
                value={viewModeTab}
                onValueChange={setViewModeTab}
                items={[
                  { id: 'populated', label: 'بيانات' },
                  { id: 'loading', label: 'تحميل' },
                  { id: 'empty', label: 'فارغ' },
                  { id: 'error', label: 'خطأ' },
                ]}
              />
            </div>
          </Card>
        </section>

        {/* 4. Data Display: Card, StatCard, StatusBadge, Table, Pagination */}
        <section id="data" className="scroll-mt-24 space-y-6">
          <SectionHeading
            number="04"
            title="البطاقات والشارات والجداول"
            description="Card وStatCard وStatusBadge وTable (يتحول لبطاقات مكدسة على الشاشات الصغيرة) وPagination."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="موردون قيد المراجعة"
              value={14}
              tone="warning"
              description="بانتظار الموافقة"
              onClick={() =>
                toast.push({ variant: 'warning', title: 'اختصار إلى الموردين المعلّقين' })
              }
            />
            <StatCard
              label="موردون نشطون"
              value={128}
              tone="success"
              description="متاحون لاستقبال الطلبات"
            />
            <StatCard
              label="متاجر نشطة"
              value={1248}
              tone="accent"
              description="أرقام tabular-nums"
            />
            <StatCard label="جاري التحميل" value={0} loading description="حالة الهيكل" />
          </div>

          <Card
            header={
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="type-heading-md text-ink-primary">
                  شارات الحالة (StatusBadge)
                </h3>
                <span className="type-label-sm text-ink-muted">
                  مرتبطة بحالات الـ API مع نص واضح دائمًا
                </span>
              </div>
            }
            footer={
              <p className="type-label-sm text-ink-muted">
                مثال لتذييل البطاقة (Card Footer) بفصل بصري هادئ.
              </p>
            }
          >
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status="ACTIVE" />
              <StatusBadge status="PENDING" />
              <StatusBadge status="SUSPENDED" />
              <StatusBadge status="REJECTED" />
              <StatusBadge status="INACTIVE" />
              <StatusBadge status="INFO" label="بريد موثّق" />
            </div>
          </Card>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="type-heading-md text-ink-primary">
                الجدول والترقيم (Table & Pagination)
              </h3>
              <span className="type-label-sm text-ink-muted">
                بدّل الحالة من تبويبات «معاينة حالة الجدول» أعلاه، أو صغّر العرض لرؤية البطاقات.
              </span>
            </div>

            <Table
              caption="قائمة تجريبية للموردين"
              columns={columns}
              data={sampleRows}
              rowKey={(row) => row.id}
              loading={viewModeTab === 'loading'}
              emptyState={
                viewModeTab === 'empty' ? (
                  <EmptyState
                    title="لا يوجد موردون ضمن هذا الفلتر"
                    description="جرّب تغيير حالة التصفية للاطلاع على سجلات أخرى."
                    action={
                      <Button variant="secondary" onClick={() => setViewModeTab('populated')}>
                        عرض البيانات
                      </Button>
                    }
                  />
                ) : undefined
              }
              errorState={
                viewModeTab === 'error' ? (
                  <ErrorState
                    onRetry={() => {
                      handleRetry();
                      setViewModeTab('populated');
                    }}
                    retrying={retrying}
                  />
                ) : undefined
              }
            />

            <Pagination page={page} limit={10} total={92} onPageChange={setPage} />
          </div>
        </section>

        {/* 5. Feedback: Dialog, ConfirmDialog, Toast, Skeleton, EmptyState, ErrorState */}
        <section id="feedback" className="scroll-mt-24 space-y-6">
          <SectionHeading
            number="05"
            title="الحوارات والإشعارات وحالات التحميل والفراغ والخطأ"
            description="تعتمد الحوارات على عنصر <dialog> الأصلي عبر showModal() مع دعم زر Escape."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card padding="lg" className="space-y-4">
              <h3 className="type-heading-md text-ink-primary">النوافذ الحوارية</h3>
              <p className="type-body-sm text-ink-secondary">
                Dialog للمعلومات أو النماذج، وConfirmDialog قبل الإيقاف أو الرفض أو التعطيل.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="secondary" onClick={() => setDialogOpen(true)}>
                  فتح حوار قياسي
                </Button>
                <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                  فتح حوار تأكيد
                </Button>
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h3 className="type-heading-md text-ink-primary">الإشعارات (Toast)</h3>
              <p className="type-body-sm text-ink-secondary">
                اضغط لإظهار إشعار حي يستخدم aria-live أسفل الشاشة.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  size="sm"
                  variant="accent"
                  onClick={() =>
                    toast.push({ variant: 'success', title: 'تم اعتماد المورد بنجاح' })
                  }
                >
                  نجاح
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() =>
                    toast.push({
                      variant: 'error',
                      title: 'تعذّر تنفيذ الإجراء',
                      description: 'يجب التحقق من البريد الإلكتروني أولًا.',
                    })
                  }
                >
                  خطأ
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    toast.push({ variant: 'warning', title: 'يرجى الانتظار قليلًا' })
                  }
                >
                  تحذير
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    toast.push({ variant: 'info', title: 'تم تحديث القائمة' })
                  }
                >
                  معلومة
                </Button>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ToastCard
              toast={{
                id: 'preview-success',
                variant: 'success',
                title: 'تم تفعيل الحساب بنجاح',
                description: 'يمكن للمتجر الآن تسجيل الدخول وإرسال الطلبات.',
              }}
              onDismiss={() => {}}
            />
            <ToastCard
              toast={{
                id: 'preview-error',
                variant: 'error',
                title: 'تعارض في حالة السجل',
                description: 'تم تحديث الحالة من جلسة أخرى.',
              }}
              onDismiss={() => {}}
            />
            <ToastCard
              toast={{
                id: 'preview-warning',
                variant: 'warning',
                title: 'تجاوزت عدد المحاولات المسموح',
                description: 'يرجى المحاولة بعد قليل.',
              }}
              onDismiss={() => {}}
            />
            <ToastCard
              toast={{
                id: 'preview-info',
                variant: 'info',
                title: 'البريد غير موثّق',
                description: 'لا يمكن اعتماد المورد قبل تأكيد البريد الإلكتروني.',
              }}
              onDismiss={() => {}}
            />
          </div>

          <Card padding="lg" className="space-y-4">
            <h3 className="type-heading-md text-ink-primary">هياكل التحميل (Skeleton)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="flex items-start gap-3">
                <Skeleton variant="circle" />
                <div className="flex-1 space-y-2">
                  <Skeleton variant="heading" className="w-1/2 h-5" />
                  <SkeletonLines lines={2} />
                </div>
              </div>
              <Skeleton variant="rect" className="h-24" />
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <EmptyState
              title="لا توجد تصنيفات بعد"
              description="أضف أول تصنيف رئيسي ليتمكن الموردون من ربط منتجاتهم به."
              action={<Button variant="primary">إضافة تصنيف</Button>}
            />
            <ErrorState
              onRetry={handleRetry}
              retrying={retrying}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-border-default bg-surface">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 type-label-sm text-ink-muted">
          <span>سلعتنا · صفحة مؤقتة لمعاينة المكونات الأساسية (/design-system)</span>
          <span>بدون مكتبات خارجية للأيقونات أو المكونات</span>
        </div>
      </footer>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="تفاصيل الحساب"
        description="مثال على حوار أصلي يستخدم showModal() ويعيد التركيز عند الإغلاق."
        footer={
          <>
            <Button variant="secondary" onClick={() => setDialogOpen(false)}>
              إغلاق
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setDialogOpen(false);
                toast.push({ variant: 'success', title: 'تم حفظ التغييرات' });
              }}
            >
              حفظ
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="اسم التصنيف" defaultValue="المشروبات" />
          <p className="type-label-sm text-ink-muted">
            يمكنك الإغلاق بالضغط على زر Escape أو النقر خارج النافذة.
          </p>
        </div>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
        loading={confirmLoading}
        variant="danger"
        title="إيقاف حساب المورد؟"
        description="سيؤدي إيقاف هذا الحساب إلى إنهاء جميع الجلسات النشطة ومنعه من الدخول حتى إعادة التفعيل."
        confirmLabel="تأكيد الإيقاف"
        cancelLabel="تراجع"
      />
    </div>
  );
}
