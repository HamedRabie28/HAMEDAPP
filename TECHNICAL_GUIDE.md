# 🛠️ الدليل التقني المتقدم

---

## 1. معمارية المشروع بالتفصيل

### Stack المستخدم:
```
Frontend:     React 18 + TypeScript
Styling:      Tailwind CSS
Routing:      React Router DOM (v6)
State Mgmt:   Context API (useContext/useState)
Database:     IndexedDB (idb library)
Charts:       Recharts
Icons:        Lucide React
Build Tool:   Vite (v6)
Dev Server:   Node.js + Vite Dev Server
```

### البنية المعمارية:
```
┌─────────────────────────────────────┐
│           UI Layer                  │
│  (Pages + Components)               │
├─────────────────────────────────────┤
│         Context API                 │
│   (StoreContext + useStore hook)   │
├─────────────────────────────────────┤
│      Data Layer                     │
│   (db.ts + security.ts)            │
├─────────────────────────────────────┤
│      IndexedDB                      │
│   (mars-bazaar-enterprise-db)      │
└─────────────────────────────────────┘
```

---

## 2. تفاصيل ملفات النظام

### Core Files:

#### **App.tsx (152 سطر)**
```typescript
الوظائف:
- تعريف جميع الـ Routes
- RequireAuth Guard
- PermissionGuard
- ShiftGuard
- Error Boundary
- System Guard Overlay

الـ Routes الرئيسية:
- /login                    → LoginPage
- /                        → Dashboard (محمي)
- /pos                     → PosPage (يتطلب وردية)
- /products, /sales, etc   → جميع الصفحات الأخرى
```

#### **types.ts (256 سطر)**
```typescript
17 نموذج بيانات رئيسي:
1. Product              (المنتج)
2. CartItem           (عنصر السلة)
3. SaleItem           (عنصر البيع)
4. Sale               (فاتورة البيع)
5. PosState           (حالة الكاشير)
6. StoreSettings      (الإعدادات)
7. PermissionType     (نوع الصلاحية)
8. ModuleType         (وحدات النظام)
9. Role               (الدور)
10. User              (المستخدم)
11. Shift             (الوردية)
12. TreasuryTransaction (معاملة خزينة)
13. Customer          (العميل)
14. Supplier          (الموردين)
15. PurchaseInvoice   (فاتورة شراء)
16. Expense           (مصروف)
17. Employee          (موظف)
+ InventoryAdjustment, Promotion, AuditLog, OnlineOrder
```

#### **StoreContext.tsx (905 سطر)**
```typescript
أكبر ملف في المشروع!

الحالة (State):
- 15+ متغيرات useState
- currentUser, currentShift
- products, sales, customers, suppliers, purchases, expenses
- shifts, users, roles, logs, adjustments, promotions
- employees, onlineOrders, treasuryTransactions, settings

المحسوبات (Computed Values):
- useMemo مع تبعيات محسوبة
- totalRevenue, totalGrossProfit, netProfit
- treasuryBalance, currentShiftSales

الدوال (100+ دالة):
- المصادقة: login, logout, hasPermission
- المنتجات: addProduct, updateProduct, deleteProduct
- المبيعات: processSale, processReturn
- العملاء: addCustomer, updateCustomer, deleteCustomer
- الخزينة: processTreasuryOperation (⭐ الدالة المركزية)
- الورديات: openShift, closeShift
- الأدوار: addRole, updateRole, deleteRole
- وكل ما يتعلق ببقية البيانات

الهيكل:
interface StoreContextType {
  // Data
  [15 متغيرات البيانات]
  
  // State
  currentUser, currentShift, isLoading, operationProgress
  
  // Stats
  totalRevenue, totalGrossProfit, netProfit, treasuryBalance
  
  // Methods
  [100+ دالة للعمليات]
}
```

#### **utils/db.ts (217 سطر)**
```typescript
Database Service Class

الإصدار: 4 (آخر إصدار)
قاعدة البيانات: mars-bazaar-enterprise-db

الجداول (17 جدول):
┌─ products         (keyPath: barcode)
├─ sales           (keyPath: id, indexes: by-date, by-cashier)
├─ customers       (keyPath: id, indexes: by-phone)
├─ suppliers       (keyPath: id)
├─ purchases       (keyPath: id)
├─ expenses        (keyPath: id)
├─ shifts          (keyPath: id)
├─ users           (keyPath: id)
├─ roles           (keyPath: id)
├─ audit_logs      (keyPath: id, indexes: by-date)
├─ adjustments     (keyPath: id)
├─ promotions      (keyPath: id)
├─ employees       (keyPath: id)
├─ online_orders   (keyPath: id)
├─ settings        (keyPath: id)
├─ treasury_transactions (keyPath: id, indexes: by-date)
└─ (جدول إضافي إذا لزم)

الـ Methods:
- getInstance()           (Singleton pattern)
- getDB()                (يعيد الـ DB instance)
- getAll<T>()           (جلب كل السجلات من جدول)
- get<T>()              (جلب سجل واحد)
- put<T>()              (إدراج أو تحديث)
- delete<T>()           (حذف)
- bulkPutProducts()     (إدراج منتجات متعددة بسرعة)

الخصائص:
- dbPromise             (يضمن اتصال واحد فقط)
- isConnected           (حالة الاتصال)
```

#### **utils/security.ts**
```typescript
التشفير والأمان

الدوال:
- hashPin(pin: string): Promise<string>
  (تشفير PIN باستخدام bcrypt أو similar)
  
- verifyPin(pin: string, hash: string): Promise<boolean>
  (التحقق من PIN المشفّر)

الاستخدام:
// التسجيل:
const hashedPin = await security.hashPin('1234');
await db.put('users', { id: 'user1', pin: hashedPin });

// تسجيل الدخول:
const verified = await security.verifyPin(inputPin, user.pin);
```

---

## 3. نمط State Management

### Context API Pattern:

```typescript
// الإنشاء:
const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Hook مخصص:
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};

// Provider:
export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State declarations
  const [products, setProducts] = useState<Record<string, Product>>({});
  // ... 14 متغير حالة أخرى
  
  // Effects
  useEffect(() => {
    // تحميل البيانات من DB
  }, []);
  
  // Computed Values
  const currentShift = useMemo(() => 
    shifts.find(s => s.status === 'open') || null, 
    [shifts]
  );
  
  // Value object
  const value: StoreContextType = {
    // data
    products, sales, customers, ... ,
    // methods
    login, logout, hasPermission, addProduct, ...
  };
  
  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};

// الاستخدام في المكونات:
const MyComponent = () => {
  const { products, addProduct } = useStore();
  // ...
};
```

---

## 4. نمط الحماية (Guard Pattern)

### RequireAuth Guard:
```typescript
const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useStore();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// الاستخدام:
<Route path="/dashboard" element={
  <RequireAuth>
    <Layout><Dashboard /></Layout>
  </RequireAuth>
} />
```

### PermissionGuard:
```typescript
const PermissionGuard: React.FC<{
  children: React.ReactNode;
  module: ModuleType;
  type?: PermissionType;
}> = ({ children, module, type = 'read' }) => {
  const { hasPermission } = useStore();

  if (!hasPermission(module, type)) {
    return (
      <div className="error-screen">
        <ShieldAlert size={48} />
        <h2>غير مصرح لك بالدخول</h2>
        <p>Error: ACCESS_DENIED_ROLE_POLICY_STRICT</p>
      </div>
    );
  }

  return <>{children}</>;
};

// الاستخدام:
<PermissionGuard module="treasury" type="write">
  <TreasuryPage />
</PermissionGuard>
```

### ShiftGuard:
```typescript
const ShiftGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentShift } = useStore();

  if (!currentShift) {
    return <Navigate 
      to="/shifts" 
      state={{ error: 'يجب فتح وردية أولاً' }} 
      replace 
    />;
  }

  return <>{children}</>;
};

// الاستخدام:
<Route path="/pos" element={
  <RequireAuth>
    <ShiftGuard>
      <PosPage />
    </ShiftGuard>
  </RequireAuth>
} />
```

---

## 5. نمط معالجة البيانات

### Data Flow Pattern:

```typescript
// 1. القراءة:
const { products } = useStore();
// تحديث تلقائي عند تغيير البيانات

// 2. الكتابة:
const handleAddProduct = (product: Product) => {
  addProduct(product); // setState + db.put + logAction
};

// 3. الحسابات:
const lowStockProducts = useMemo(
  () => getLowStockProducts(),
  [getLowStockProducts]
); // تُحدّث فقط عند تغيير الدالة

// 4. الحفظ المزدوج:
const addProduct = (p: Product) => {
  setProducts(prev => ({ ...prev, [p.barcode]: p })); // State
  db.put('products', p); // Database
  logAction('ADD_PRODUCT', `Added: ${p.name}`); // Audit
};
```

---

## 6. نمط حساب الأرباح (Profit Precision)

```typescript
// Helper function:
const safeRound = (num: number): number => {
  return Math.round((num + Number.EPSILON) * 100) / 100;
};

// في processSale:
const saleItems = items.map(i => {
  const cost = safeRound(currentProd?.costPrice || 0);
  const price = safeRound(i.price);
  const lineTotal = safeRound(price * i.quantity);
  const lineCost = safeRound(cost * i.quantity);
  const lineProfit = safeRound(lineTotal - lineCost);

  return {
    ...i,
    price,
    total: lineTotal,
    costPrice: cost,
    profit: lineProfit,
    totalCost: lineCost
  };
});

totalCost = safeRound(saleItems.reduce((acc, i) => acc + i.totalCost, 0));

const sale: Sale = {
  // ...
  totalAmount: safeRound(finalTotal),
  totalCost: safeRound(isReturnMode ? -totalCost : totalCost),
  netProfit: safeRound(finalAmount - totalCost),
  // ...
};
```

---

## 7. نمط العوائد (Return Pattern)

```typescript
// في processSale:
processSale(
  items,
  total,
  discount,
  customerId,
  isReturnMode = false  // ⭐ العلم الجديد
)

// في البيع:
if (isReturnMode) {
  p.stock += item.quantity; // إرجاع للمخزون
  sale.totalAmount = -finalTotal; // إيراد سالب
  sale.totalCost = -totalCost; // تكلفة سالبة
  sale.netProfit = -finalNetProfit; // ربح سالب
}

// في processSale جديد:
processSale(itemsToReturn, returnTotal, 0, customerId, true)

// يتم تسجيل كـ Sale عادي لكن بأرقام سالبة!
```

---

## 8. نمط إغلاق الوردية (Shift Closure)

```typescript
const closeShift = (endCash: number) => {
  const shift = currentShift;
  if (!shift) return;

  const shiftSales = sales.filter(s => s.shiftId === shift.id);
  const variance = endCash - 
    (shift.startCash + 
     shiftSales.reduce((acc, s) => acc + s.totalAmount, 0));

  // تحديث الوردية:
  const closedShift = {
    ...shift,
    endTime: new Date().toISOString(),
    endCash,
    variance,
    status: 'closed' as const
  };

  // إنشاء معاملة خزينة:
  const treasuryOp: TreasuryOperationPayload = {
    type: 'shift_close',
    subType: 'shift_close',
    amount: shift.totalSalesCash,
    netProfit: shiftSales.reduce((acc, s) => acc + s.netProfit, 0),
    description: `Shift closure - Shift ${shift.id}`,
    relatedId: shift.id
  };

  // تنفيذ المعاملة:
  processTreasuryOperation(treasuryOp);
};
```

---

## 9. نمط الأصوات (Sound System)

```typescript
const playSound = (type: 'click' | 'success' | 'error' | 'scan' | 'notification') => {
  if (!settings.soundEnabled) return;

  const soundMap = {
    click: '/sounds/mars/click.mp3',
    success: '/sounds/mars/success.mp3',
    error: '/sounds/mars/error.mp3',
    scan: '/sounds/mars/scan.mp3',
    notification: '/sounds/mars/notification.mp3'
  };

  const audio = new Audio(soundMap[type]);
  audio.volume = settings.soundVolume;
  audio.play().catch(() => {
    // الخادم قد لا يدعم الصوت في بعض الحالات
  });
};

// الاستخدام:
playSound('scan');
```

---

## 10. نمط النسخ الاحتياطية (Backup)

```typescript
const createBackup = async () => {
  try {
    const backup = {
      timestamp: new Date().toISOString(),
      version: DB_VERSION,
      data: {
        products: await db.getAll('products'),
        sales: await db.getAll('sales'),
        customers: await db.getAll('customers'),
        // ... جميع الجداول
      }
    };

    const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mars-backup-${backup.timestamp}.json`;
    a.click();
  } catch (e) {
    console.error('Backup failed:', e);
  }
};

const restoreBackup = async (file: File) => {
  try {
    const text = await file.text();
    const backup = JSON.parse(text);

    for (const [store, records] of Object.entries(backup.data)) {
      for (const record of records as any[]) {
        await db.put(store as any, record);
      }
    }
    // إعادة تحميل الصفحة
    window.location.reload();
  } catch (e) {
    console.error('Restore failed:', e);
  }
};
```

---

## 11. نمط التثبيت والتشغيل

### البيانات الأولية:
```typescript
// عند فتح التطبيق للمرة الأولى (users.length === 0):
const adminRole: Role = {
  id: 'admin_role',
  name: 'مدير النظام',
  description: 'صلاحيات كاملة',
  isSystem: true,
  permissions: {
    dashboard: ['read', 'write', 'delete', 'export'],
    pos: ['read', 'write', 'delete', 'export'],
    // ... جميع الوحدات مع جميع الصلاحيات
    settings: ['read', 'write', 'delete', 'export']
  }
};

const adminUser: User = {
  id: 'admin',
  username: 'admin',
  name: 'Admin',
  role: 'admin',
  roleId: 'admin_role',
  pin: await security.hashPin('1234')
};

await db.put('roles', adminRole);
await db.put('users', adminUser);
```

---

## 12. معالجة الأخطاء (Error Handling)

### حدود الأخطاء:
```typescript
export const ErrorBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasError, setHasError] = useState(false);

  const handleError = (error: Error) => {
    console.error('Error caught by boundary:', error);
    setHasError(true);
  };

  if (hasError) {
    return (
      <div className="error-screen">
        <h1>حدث خطأ</h1>
        <p>يرجى إعادة تحميل الصفحة</p>
        <button onClick={() => window.location.reload()}>
          إعادة تحميل
        </button>
      </div>
    );
  }

  return <>{children}</>;
};
```

### معالجة الأخطاء في التخزين:
```typescript
async put<K extends keyof MarsDB>(storeName: K, value: MarsDB[K]['value']) {
  const db = await this.getDB();
  try {
    return await db.put(storeName, value);
  } catch (e: any) {
    if (e.name === 'QuotaExceededError') {
      alert('ذاكرة المتصفح ممتلئة! يرجى مسح البيانات القديمة.');
      throw new Error('Storage Quota Exceeded');
    }
    throw e;
  }
}
```

---

## 13. نمط الرسوم البيانية (Charts)

```typescript
import { ComposedChart, BarChart, AreaChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// البيانات:
const hourlyData = [
  { name: '0:00', revenue: 0, profit: 0, count: 0 },
  { name: '1:00', revenue: 150, profit: 50, count: 3 },
  // ... للساعات الـ 24
];

// الرسم البياني:
<ResponsiveContainer width="100%" height={400}>
  <ComposedChart data={hourlyData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="revenue" fill="#ea580c" />
    <Area type="monotone" dataKey="profit" fill="#f97316" stroke="#f97316" />
  </ComposedChart>
</ResponsiveContainer>
```

---

## 14. نمط التصفية والبحث

```typescript
// البحث البسيط:
const searchResults = products.filter(p =>
  p.name.toLowerCase().includes(query.toLowerCase()) ||
  p.barcode.includes(query)
);

// البحث المتقدم (مع أرقام):
const fuzzySearch = (query: string, items: any[], searchFields: string[]) => {
  return items.filter(item =>
    searchFields.some(field =>
      String(item[field]).toLowerCase().includes(query.toLowerCase())
    )
  );
};

// التصفية حسب التاريخ:
const todayStr = new Date().toISOString().split('T')[0];
const todaysSales = sales.filter(s => s.date.startsWith(todayStr));
```

---

## 15. الوحدات والعلاقات

```
Product (المنتج) ──┐
                   ├─→ CartItem (عنصر السلة)
                   │      │
                   │      └─→ Sale (البيع)
                   │             │
                   │             └─→ SaleItem
                   │
                   └─→ Promotion (عرض)
                   │
                   └─→ InventoryAdjustment (تعديل)

Shift (وردية) ──────┐
                    ├─→ Sale (مبيعات الوردية)
                    │
                    ├─→ Expense (مصروفات)
                    │
                    └─→ TreasuryTransaction (معاملة خزينة)

User (مستخدم) ──────┐
                    └─→ Role (دور مع صلاحيات)

Customer (عميل) ────┐
                    └─→ Sale (شراء العميل)

Supplier (موردين)───┐
                    └─→ PurchaseInvoice (فاتورة شراء)

Employee (موظف) ─────┐
                     └─→ Attendance Log (حضور)
```

---

## الخلاصة التقنية

```
✅ معمارية نظيفة وسهلة الصيانة
✅ Context API للإدارة الحالة المركزية
✅ TypeScript للأمان الكامل
✅ IndexedDB للسرعة العالية
✅ نمط الحراس لحماية النظام
✅ حسابات مالية دقيقة
✅ نظام صلاحيات متقدم
✅ سجل تدقيق شامل
✅ معالجة أخطاء فعالة
✅ واجهة مستجيبة وجميلة
```

**نظام احترافي بمعايير عالية من الجودة والأداء!** 🎯
