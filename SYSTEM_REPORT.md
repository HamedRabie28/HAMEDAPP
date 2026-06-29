# 📊 تقرير تحليل نظام بازار المريخ (BAZAR_MARS)

**تاريخ الإنشاء:** 5 يناير 2026  
**نوع النظام:** تطبيق إدارة بيع بالتجزئة متقدم  
**التقنيات المستخدمة:** React 18 + TypeScript + Vite + Tailwind CSS

---

## 🎯 1. نظرة عامة على النظام

### الغرض الأساسي:
نظام **متكامل لإدارة المتاجر التجزئية** يجمع بين:
- ✅ نقطة بيع (POS) متقدمة
- ✅ إدارة المخزون والمنتجات
- ✅ إدارة المبيعات والعوائد
- ✅ إدارة الموارد البشرية والمكافآت
- ✅ إدارة المالية والخزينة والديون
- ✅ نظام الأدوار والصلاحيات المرن
- ✅ تقارير وتحليلات ذكية (AI Insights)
- ✅ نظام الموريدين والمشتريات
- ✅ إدارة الورديات (Shifts)

---

## 🏗️ 2. البنية المعمارية للمشروع

```
BAZAR_MARS/
├── App.tsx                 # نقطة الدخول الرئيسية + التوجيه
├── context/
│   └── StoreContext.tsx   # 905 سطر - محرك النظام الرئيسي (State Management)
├── components/            # مكونات React المشتركة
│   ├── Layout.tsx
│   ├── PosTable.tsx
│   ├── CheckoutModal.tsx
│   ├── ReceiptModal.tsx
│   ├── SearchModal.tsx
│   ├── PurchaseDetailModal.tsx
│   ├── InventoryManager.tsx
│   ├── PosFooter.tsx
│   └── SystemGuard.tsx     # نظام الحماية والتحقق
├── pages/                 # 25 صفحة رئيسية
│   ├── Dashboard.tsx       # لوحة التحكم الرئيسية
│   ├── PosPage.tsx        # نقطة البيع (742 سطر)
│   ├── LoginPage.tsx      # تسجيل الدخول
│   ├── SalesPage.tsx      # سجل المبيعات
│   ├── ProductsPage.tsx   # إدارة المنتجات
│   ├── InventoryAdjustmentPage.tsx
│   ├── PromotionsPage.tsx
│   ├── BarcodeGeneratorPage.tsx
│   ├── PurchasesPage.tsx
│   ├── ExpensesPage.tsx
│   ├── CustomersPage.tsx
│   ├── DebtsPage.tsx
│   ├── ShiftPage.tsx
│   ├── TreasuryPage.tsx
│   ├── EmployeesPage.tsx
│   ├── ReturnsPage.tsx
│   ├── ReportsPage.tsx
│   ├── AuditLogsPage.tsx
│   ├── PriceCheckerPage.tsx
│   ├── SmartInsightsPage.tsx
│   ├── RolesPage.tsx
│   └── SettingsPage.tsx
├── utils/
│   ├── db.ts              # خدمة قاعدة البيانات (IndexedDB)
│   ├── security.ts        # تشفير وتأمين البيانات
│   └── SystemDoctor.ts    # أداة التشخيص والصيانة
├── types.ts               # تعريفات TypeScript (256 سطر)
├── constants.ts           # الثوابت والإعدادات
├── package.json           # المتطلبات
├── tsconfig.json          # إعدادات TypeScript
└── vite.config.ts         # إعدادات التطوير
```

---

## 📦 3. المتطلبات والتبعيات

### الإصدارات الرئيسية:
```json
{
  "React": "18.3.1",
  "React Router": "6.22.3",
  "TypeScript": "5.8.2",
  "Vite": "6.2.0",
  "Recharts": "2.12.2 (للرسوم البيانية)",
  "Lucide Icons": "0.344.0",
  "Tailwind CSS": "المدمجة"
}
```

### قاعدة البيانات:
- **IndexedDB** مع مكتبة `idb` (v8.0.0)
- اسم قاعدة البيانات: `mars-bazaar-enterprise-db` (الإصدار 4)
- **محلية تماماً** - لا توجد اتصالات خارجية للبيانات

---

## 🗂️ 4. هيكل البيانات (Data Models)

### 📊 النماذج الأساسية:

#### 1️⃣ **Product (المنتج)**
```typescript
{
  barcode: string,           // المفتاح الأساسي
  name: string,
  price: number,            // سعر البيع
  costPrice: number,        // سعر التكلفة (الشراء)
  category?: string,
  unit?: string,            // (قطعة، كيلو، كرتون)
  stock: number,            // الكمية المتوفرة
  minStock: number          // الحد الأدنى للتنبيه
}
```

#### 2️⃣ **CartItem (عنصر السلة)**
```typescript
extends Product {
  quantity: number,
  total: number,
  scanOrder: number,        // ترتيب الفحص
  discount?: number,
  originalPrice?: number
}
```

#### 3️⃣ **Sale (البيع)**
```typescript
{
  id: string,
  date: string,             // ISO format
  totalAmount: number,      // الإجمالي بعد الخصم
  subTotal: number,         // قبل الخصم
  discount: number,
  totalCost: number,        // تكلفة البضائع المباعة (COGS)
  netProfit: number,        // الربح الإجمالي (totalAmount - totalCost)
  totalItems: number,
  items: SaleItem[],
  cashier: string,
  shiftId?: string,
  customerId?: string,
  isReturn?: boolean,       // ⭐ دعم العوائد
  originalSaleId?: string,
  returnReason?: string,
  notes?: string
}
```

#### 4️⃣ **Shift (الوردية)**
```typescript
{
  id: string,
  cashierId: string,
  cashierName: string,
  startTime: string,
  endTime?: string,
  durationHours: number,    // 8 أو 12 ساعة
  expectedEndTime?: string,
  startCash: number,        // النقد الافتتاحي
  totalSalesCash: number,
  totalReturnsCash: number,
  totalExpensesCash: number,
  endCash?: number,         // النقد الختامي
  variance?: number,        // الفرق
  status: 'open' | 'closed'
}
```

#### 5️⃣ **Shift Guard (حماية الوردية)**
```typescript
ShiftGuard يمنع الدخول للبيع POS إذا لم تكن هناك وردية مفتوحة
```

#### 6️⃣ **TreasuryTransaction (معاملة الخزينة)** ⭐ جديد
```typescript
{
  id: string,
  date: string,
  type: 'deposit' | 'withdrawal' | 'shift_close',
  amount: number,
  netProfit?: number,       // الربح الفعلي
  description: string,
  category: string,         // (إيرادات الوردية، دفع موردين، إيداع خارجي)
  performedBy: string,
  relatedId?: string        // معرّف الوردية أو الموردين
}
```

#### 7️⃣ **User & Role (المستخدم والدور)**
```typescript
User {
  id: string,
  username: string,
  name: string,
  role: 'admin' | 'cashier' | string,
  roleId?: string,          // رابط للدور المخصص
  pin?: string             // PIN مشفّر
}

Role {
  id: string,
  name: string,
  description: string,
  isSystem?: boolean,       // لا يمكن حذفها
  permissions: Record<ModuleType, PermissionType[]>
}
```

#### 8️⃣ **ModuleType & PermissionType** (نظام الصلاحيات)
```typescript
ModuleType:
  'dashboard', 'pos', 'sales', 'shifts', 'financials',
  'treasury', 'expenses', 'products', 'inventory_ops',
  'suppliers', 'customers', 'hr', 'reports', 'ai_insights',
  'users', 'settings'

PermissionType:
  'read', 'write', 'delete', 'export'
```

#### 9️⃣ **Customer (العميل)**
```typescript
{
  id: string,
  name: string,
  phone: string,
  totalSpent: number,       // إجمالي الإنفاق
  loyaltyPoints: number,    // نقاط الولاء
  lastVisit: string,        // آخر زيارة
  notes?: string,
  balance?: number          // الدين
}
```

#### 🔟 **Supplier & PurchaseInvoice (الموردون والمشتريات)**
```typescript
Supplier {
  id: string,
  name: string,
  phone: string,
  contactPerson: string,
  address?: string,
  balance?: number          // الدين للموردين
}

PurchaseInvoice {
  id: string,
  supplierId: string,
  supplierName: string,
  date: string,
  items: PurchaseItem[],
  subTotal: number,
  discount: number,
  totalAmount: number,      // المبلغ النهائي
  paidAmount: number,       // المبلغ المدفوع
  remainingAmount: number,  // يُضاف لدين الموردين
  status: 'received',
  notes?: string
}
```

#### 1️⃣1️⃣ **Expense (المصروفات)**
```typescript
{
  id: string,
  category: string,
  description: string,
  amount: number,
  date: string,
  recordedBy: string,
  shiftId?: string         // مرتبط بالوردية
}
```

#### 1️⃣2️⃣ **InventoryAdjustment (تعديلات المخزون)**
```typescript
{
  id: string,
  date: string,
  type: 'damage' | 'expiry',
  status: 'completed' | 'pending_replacement' | 'replaced',
  items: [{ barcode, name, quantity, cost }],
  totalLoss: number,        // خسارة البضائع
  notes?: string,
  recordedBy: string
}
```

#### 1️⃣3️⃣ **Promotion (العروض الترويجية)**
```typescript
{
  id: string,
  name: string,
  productBarcode: string,
  productName: string,
  type: 'percentage' | 'fixed_amount',
  value: number,
  startDate: string,
  endDate: string,
  isActive: boolean
}
```

#### 1️⃣4️⃣ **Employee (الموظف)**
```typescript
{
  id: string,
  name: string,
  role: string,
  phone: string,
  baseSalary: number,
  joinDate: string,
  isActive: boolean,
  attendanceLog: [{ date, status: 'present'|'absent'|'late' }]
}
```

#### 1️⃣5️⃣ **AuditLog (سجل التدقيق)**
```typescript
{
  id: string,
  action: string,
  details: string,
  user: string,
  role: string,
  timestamp: string,
  severity: 'info' | 'warning' | 'danger'
}
```

#### 1️⃣6️⃣ **OnlineOrder (الطلبات الأونلاين)**
```typescript
{
  id: string,
  customerName: string,
  phone: string,
  address: string,
  totalAmount: number,
  status: 'pending' | 'preparing' | 'out_for_delivery' | 'delivered',
  items: CartItem[],
  date: string,
  driverName?: string
}
```

#### 1️⃣7️⃣ **StoreSettings (إعدادات المتجر)**
```typescript
{
  storeName: string,
  storeAddress: string,
  phone: string,
  footerMessage: string,
  currency: string,         // (ج.م مثلاً)
  printerWidth: '80mm' | '58mm',
  autoPrint: boolean,
  showLogo: boolean,
  headerAlignment: 'center' | 'right' | 'left',
  theme: 'mars' | 'ocean' | 'midnight' | 'forest',
  soundEnabled: boolean,
  soundVolume: number,
  soundPack: 'mars' | 'classic' | 'zen'
}
```

---

## 🔐 5. نظام الأمان والمصادقة

### المستويات الثلاثة للحماية:

#### 1️⃣ **RequireAuth (حماية المصادقة)**
```typescript
- يتحقق من تسجيل دخول المستخدم
- يعيد الكل إلى صفحة تسجيل الدخول إذا لم يكن مسجلاً
- يحفظ موقع الصفحة الأصلي للعودة إليها
```

#### 2️⃣ **PermissionGuard (حماية الصلاحيات)**
```typescript
- نظام مصفوفة صلاحيات قوية
- 16 وحدة نظام مع 4 أنواع صلاحيات
- يرفض الوصول مع شاشة خطأ واضحة
- Admin له صلاحيات كاملة تلقائياً
```

#### 3️⃣ **ShiftGuard (حماية الوردية)**
```typescript
- يجبر فتح وردية قبل الدخول لـ POS
- يعيد المستخدم لصفحة إدارة الورديات
```

### التشفير:
- تشفير PIN باستخدام `security.ts`
- استخدام `await security.hashPin()` و `security.verifyPin()`

---

## 🎮 6. الصفحات الرئيسية (25 صفحة)

| الصفحة | الوصف | المسؤول |
|--------|--------|---------|
| **Dashboard** | لوحة التحكم الرئيسية - إحصائيات حية | الكل |
| **PosPage** | نقطة البيع - البيع المباشر | كاشير + مدير |
| **LoginPage** | تسجيل الدخول الآمن | الكل |
| **ProductsPage** | إدارة المنتجات والباركود | مدير |
| **SalesPage** | سجل المبيعات والتقارير | مدير + محاسب |
| **PurchasesPage** | إدارة الموريدين والشراء | مدير + محاسب |
| **InventoryAdjustmentPage** | تعديلات المخزون (تلف، انتهاء صلاحية) | مدير |
| **PromotionsPage** | العروض والخصومات | مدير |
| **BarcodeGeneratorPage** | طباعة الباركود | مدير |
| **ShiftPage** | فتح وإغلاق الورديات | كاشير + مدير |
| **ExpensesPage** | المصروفات اليومية | مدير + محاسب |
| **CustomersPage** | إدارة قاعدة العملاء | مدير |
| **DebtsPage** | إدارة الديون (عملاء وموريدين) | محاسب |
| **TreasuryPage** | إدارة الخزينة والتحويلات | مدير + محاسب |
| **EmployeesPage** | الموارد البشرية والرواتب | مدير |
| **ReturnsPage** | معالجة العوائد | كاشير + مدير |
| **ReportsPage** | تقارير مفصلة وتحليلات | مدير |
| **SmartInsightsPage** | تحليلات ذكية بـ AI | مدير |
| **AuditLogsPage** | سجل التدقيق والأنشطة | مدير |
| **RolesPage** | إدارة الأدوار والصلاحيات | مدير |
| **PriceCheckerPage** | بحث سعر المنتج | الكل |
| **SettingsPage** | إعدادات المتجر والنسخ الاحتياطي | مدير |

---

## 🎯 7. الوحدات الرئيسية والمميزات

### 1. **نقطة البيع (POS) - PosPage.tsx (742 سطر)**
```
✅ إضافة/حذف/تعديل المنتجات في السلة
✅ دعم الكود الشريطي (Barcode Scanner)
✅ خصومات على المنتجات والفاتورة
✅ إدارة عملاء متعددين
✅ نمط العودة (Return Mode) - بخلفية حمراء
✅ سلات فواتير متعددة
✅ حفظ وملء الفواتير
✅ طباعة الإيصالات
✅ صوت عند المسح
✅ حماية Shift Guard
```

### 2. **لوحة التحكم (Dashboard)**
```
✅ إحصائيات يومية حقيقية
✅ رسوم بيانية ساعية للإيرادات والأرباح
✅ تنبيهات المنتجات ذات المخزون المنخفض
✅ ساعة حية بالتوقيت الفعلي
✅ تحية شخصية (صباح الخير/طاب يومك/مساء الخير)
✅ إجمالي الإيرادات والأرباح والمصروفات
✅ متوسط قيمة الطلب
```

### 3. **نظام الورديات (Shifts)**
```
✅ فتح وردية بنقد افتتاحي
✅ تحديد مدة الوردية (8 أو 12 ساعة)
✅ إغلاق الوردية مع نقد ختامي
✅ حساب الفرق (Variance)
✅ ربط المبيعات والمصروفات بالوردية
✅ تقارير الورديات التفصيلية
```

### 4. **نظام إدارة المخزون**
```
✅ إضافة/تحديث/حذف المنتجات
✅ تتبع الرصيد والحد الأدنى
✅ تنبيهات الرصيد المنخفض
✅ تعديلات المخزون (تلف، انتهاء صلاحية)
✅ توليد وطباعة الأكواد الشريطية
✅ عروض ترويجية مرنة
```

### 5. **نظام المبيعات والعوائد**
```
✅ تسجيل المبيعات بدقة عالية
✅ حساب الربح والتكلفة التفصيلي
✅ دعم العوائد الكاملة والجزئية
✅ تتبع العملاء وسجل الشراء
✅ نقاط الولاء
```

### 6. **نظام إدارة الخزينة (Treasury) ⭐**
```
✅ إيداعات ومسحوبات نقدية
✅ ربط بإغلاق الورديات
✅ تتبع الربح الفعلي
✅ تصنيفات معاملات مرنة
✅ رصيد خزينة محدث تلقائياً
```

### 7. **نظام الأدوار والصلاحيات**
```
✅ 16 وحدة نظام قابلة للتحكم
✅ 4 مستويات صلاحيات (read, write, delete, export)
✅ دور افتراضي للمدير (Admin)
✅ إنشاء أدوار مخصصة
✅ حماية صارمة (No Access = خطأ واضح)
```

### 8. **نظام التقارير والتحليلات**
```
✅ تقارير المبيعات اليومية/الشهرية
✅ تحليل الربح والخسارة
✅ تقارير المخزون
✅ تقارير الموردين والديون
✅ تقارير الموظفين والحضور
✅ سجل التدقيق الكامل
```

---

## 💾 8. خدمات البيانات (StoreContext.tsx - 905 سطر)

### الدوال الأساسية:

```typescript
// المصادقة
login(username, pin): Promise<boolean>
logout(): void
hasPermission(module, type): boolean

// المنتجات
addProduct(p): void
updateProduct(p): void
deleteProduct(barcode): void
getLowStockProducts(): Product[]

// المبيعات
processSale(items, total, discount, customerId, isReturnMode): Sale
processReturn(originalSale, itemsToReturn, reason): void

// العملاء
addCustomer(c), updateCustomer(c), deleteCustomer(id)
updateCustomerBalance(id, amount)

// الموريدون والمشتريات
addSupplier(s), addPurchase(p)
updateSupplierBalance(id, amount)

// الورديات
openShift(startCash, durationHours)
closeShift(endCash)

// الخزينة ⭐
processTreasuryOperation(op): Promise<boolean>

// الموظفين
addEmployee(e), updateEmployee(e), deleteEmployee(id)
markAttendance(id, status)

// الأدوار والمستخدمين
addRole(r), updateRole(r), deleteRole(id)
addUser(u), updateUser(u), deleteUser(id)

// الأخرى
updateSettings(s)
createBackup(): Promise<void>
restoreBackup(file): Promise<void>
playSound(type): void
```

---

## 🗄️ 9. قاعدة البيانات (IndexedDB)

### المتاجر (Object Stores):

```typescript
// جدول المنتجات
products: {
  keyPath: 'barcode',
  indexes: { 'by-name': 'name' }
}

// جدول المبيعات
sales: {
  keyPath: 'id',
  indexes: { 'by-date': 'date', 'by-cashier': 'cashier' }
}

// جدول العملاء
customers: {
  keyPath: 'id',
  indexes: { 'by-phone': 'phone' }
}

// جدول الخزينة (جديد)
treasury_transactions: {
  keyPath: 'id',
  indexes: { 'by-date': 'date' }
}

// الجداول الأخرى:
suppliers, purchases, expenses, shifts, users, roles,
adjustments, promotions, employees, online_orders,
settings, audit_logs
```

### التحديث التلقائي:
- الإصدار 4 من قاعدة البيانات
- تحديث تلقائي عند التغييرات الكبرى

---

## 🎨 10. واجهة المستخدم (UI/UX)

### ألوان المواضيع:
```
mars (الافتراضي): برتقالي وأسود
ocean: أزرق وفيروزي
midnight: أبيض وأسود
forest: أخضر غابة
```

### مكونات التصميم:
```
✅ Tailwind CSS (Utility-first)
✅ Lucide Icons (الرموز)
✅ Recharts (الرسوم البيانية)
✅ Modal المشروط
✅ Toast Notifications
✅ Loading States
✅ Dark Mode (افتراضي)
```

### الاستجابة:
- تصميم ديناميكي يتأقلم مع الشاشات
- دعم الاتجاه العربي (RTL)

---

## 🔔 11. الإحصائيات والحسابات

### دقة مالية عالية:
```typescript
safeRound(num): number
// تقريب آمن للمنازل العشرية
Math.round((num + Number.EPSILON) * 100) / 100
```

### المقاييس المحسوبة تلقائياً:

| المقياس | الصيغة |
|---------|--------|
| **الإيراد (Revenue)** | مجموع المبيعات اليومية |
| **الربح الإجمالي (Gross Profit)** | إيراد - تكلفة البضائع المباعة |
| **الربح الصافي (Net Profit)** | الربح الإجمالي - المصروفات |
| **متوسط قيمة الطلب** | الإيراد ÷ عدد الفواتير |
| **رصيد الخزينة** | الإيداعات - المسحوبات |
| **دين الموردين** | باقي المشتريات غير المدفوعة |
| **دين العملاء** | فواتير غير مسددة |

---

## 📝 12. سجل التدقيق والأمان

### معلومات التسجيل:
```typescript
AuditLog {
  id: string,
  action: 'LOGIN', 'LOGOUT', 'ADD_PRODUCT', 'DELETE_PRODUCT', etc.,
  details: string,
  user: string,
  role: string,
  timestamp: ISO string,
  severity: 'info' | 'warning' | 'danger'
}
```

### الإجراءات المسجلة:
- تسجيل الدخول والخروج
- إضافة/تعديل/حذف المنتجات
- عمليات المبيعات والعوائد
- فتح/إغلاق الورديات
- إضافة/حذف المستخدمين
- جميع معاملات الخزينة

---

## 🚀 13. كيفية البدء

### الخطوات:
```bash
# 1. تثبيت المتطلبات
npm install

# 2. تشغيل الخادم
npm run dev

# 3. الدخول من http://localhost:3000
# المستخدم الافتراضي: admin / 1234
```

### المستخدم الافتراضي:
```
Username: admin
PIN: 1234
Role: Admin (صلاحيات كاملة)
```

---

## 🔧 14. التقنيات المستخدمة

### الواجهة الأمامية (Frontend):
- **React 18**: مكتبة واجهات المستخدم
- **TypeScript**: لغة برمجة محسّنة
- **Vite**: أداة البناء السريعة
- **Tailwind CSS**: تصاميم فعالة
- **Lucide Icons**: رموز جميلة
- **React Router**: التوجيه بين الصفحات
- **Recharts**: رسوم بيانية تفاعلية

### قاعدة البيانات:
- **IndexedDB**: محلية وسريعة جداً
- **idb Library**: واجهة موثوقة

### الأمان:
- **PIN Hashing**: تشفير أرقام المرور
- **Permission Matrix**: نظام صلاحيات قوي
- **Shift Guard**: حماية العمليات الحساسة

---

## 📊 15. معلومات إضافية

### حجم المشروع:
```
- عدد الملفات: ~50 ملف
- إجمالي الأسطر البرمجية: ~5000+ سطر
- عدد الصفحات: 25 صفحة
- عدد المكونات: 10+ مكونات
- عدد نماذج البيانات: 17 نموذج
```

### الإصدار:
```
الإصدار: 0.0.0 (في المرحلة الأولى)
الاسم: بازار-المريخ (BAZAR_MARS)
اللغة الأساسية: العربية + الإنجليزية
```

### الميزات المتقدمة:
```
✅ نظام صلاحيات متقدم (RBAC)
✅ نقود دقيقة لـ cent precision
✅ دعم أكثر من وحدة عملة
✅ طباعة الإيصالات المباشرة
✅ نسخ احتياطية واستعادة
✅ سجل تدقيق شامل
✅ رسوم بيانية حية
✅ دعم العوائد والمرتجعات
✅ نظام خزينة متطور
✅ إدارة الديون الذكية
```

---

## 🎓 الخلاصة

**نظام بازار المريخ** هو حل **متكامل وقابل للتوسع** لإدارة المتاجر التجزئية:

✅ **شامل**: يغطي جميع جوانب العمل (بيع، مخزون، مالية، موارد بشرية)  
✅ **آمن**: نظام صلاحيات قوي وتشفير البيانات  
✅ **دقيق**: حسابات مالية دقيقة لـ cent precision  
✅ **سريع**: قاعدة بيانات محلية IndexedDB  
✅ **سهل الاستخدام**: واجهة حديثة وسلسة  
✅ **موثوق**: سجل تدقيق شامل ونسخ احتياطية  
✅ **قابل للتوسع**: معمارية مرنة وأدوار مخصصة  

---

**نموذج البيانات والمعمارية مصممة للعمل مع متاجر صغيرة إلى متوسطة الحجم،**  
**مع إمكانية التوسع المستقبلي للمتاجر الكبيرة والسلاسل التجارية.**

---

**تم إعداد التقرير:** 5 يناير 2026  
**بواسطة:** نظام تحليل النظم الآلي
