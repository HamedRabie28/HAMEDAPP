import React from "react";
import {
  HashRouter,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  BarChart3,
  Boxes,
  CreditCard,
  LayoutDashboard,
  Lock,
  LogOut,
  PackagePlus,
  ReceiptText,
  Settings,
  ShieldAlert,
  Store,
  Users,
} from "lucide-react";
import { ModuleType, PermissionType } from "./types";

type StoreContextValue = {
  currentUser: { id: string; name: string; role: string } | null;
  currentShift: { id: string; cashierName: string } | null;
  hasPermission: (module: ModuleType, type?: PermissionType) => boolean;
  hasZoneAccess: (module: ModuleType) => boolean;
};

const StoreContext = React.createContext<StoreContextValue | null>(null);

const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = React.useMemo<StoreContextValue>(
    () => ({
      currentUser: { id: "admin", name: "مدير النظام", role: "admin" },
      currentShift: { id: "demo-shift", cashierName: "مدير النظام" },
      hasPermission: () => true,
      hasZoneAccess: () => true,
    }),
    [],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

const useStore = () => {
  const context = React.useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
};

const modules = [
  { path: "/", label: "لوحة التحكم", icon: LayoutDashboard },
  { path: "/pos", label: "نقطة البيع", icon: Store },
  { path: "/products", label: "المنتجات", icon: Boxes },
  { path: "/sales", label: "المبيعات", icon: ReceiptText },
  { path: "/purchases", label: "المشتريات", icon: PackagePlus },
  { path: "/customers", label: "العملاء", icon: Users },
  { path: "/reports", label: "التقارير", icon: BarChart3 },
  { path: "/treasury", label: "الخزنة", icon: CreditCard },
  { path: "/settings", label: "الإعدادات", icon: Settings },
];

const pageTitles: Record<string, string> = {
  "/": "لوحة التحكم",
  "/pos": "نقطة البيع",
  "/products": "إدارة المنتجات",
  "/adjustments": "تسوية المخزون",
  "/barcodes": "مولد الباركود",
  "/promotions": "العروض",
  "/sales": "سجل المبيعات",
  "/shifts": "الورديات",
  "/treasury": "الخزنة",
  "/returns": "المرتجعات",
  "/debts": "الديون",
  "/expenses": "المصروفات",
  "/customers": "العملاء",
  "/purchases": "المشتريات",
  "/reports": "التقارير",
  "/insights": "الرؤى الذكية",
  "/employees": "الموظفون",
  "/roles": "الأدوار والصلاحيات",
  "/logs": "سجلات التدقيق",
  "/settings": "الإعدادات",
  "/price-check": "فاحص السعر",
};

const stats = [
  { label: "مبيعات اليوم", value: "0.00", accent: "text-emerald-400" },
  { label: "المنتجات", value: "0", accent: "text-sky-400" },
  { label: "الفواتير", value: "0", accent: "text-orange-400" },
  { label: "التنبيهات", value: "0", accent: "text-rose-400" },
];

const Page: React.FC<{ title?: string }> = ({ title }) => (
  <section className="animate-enter space-y-6">
    <div>
      <p className="text-sm font-bold text-orange-400">بازار المريخ</p>
      <h1 className="mt-2 text-3xl font-black text-white">{title}</h1>
    </div>

    <div className="grid gap-4 md:grid-cols-4">
      {stats.map((item) => (
        <article
          key={item.label}
          className="rounded-lg border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-black/20"
        >
          <p className="text-sm font-bold text-slate-400">{item.label}</p>
          <p className={`mt-3 text-3xl font-black ${item.accent}`}>
            {item.value}
          </p>
        </article>
      ))}
    </div>

    <div className="rounded-lg border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-black text-white">جاهز للعمل</h2>
      <p className="mt-3 max-w-3xl leading-8 text-slate-300">
        تم تحميل الواجهة الأساسية بنجاح. يمكن متابعة إضافة ملفات الوحدات
        التفصيلية لاحقاً بدون تعطيل عملية النشر.
      </p>
    </div>
  </section>
);

const Layout: React.FC = () => {
  const { currentUser } = useStore();

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100" dir="rtl">
      <aside className="hidden w-72 shrink-0 border-l border-slate-800 bg-slate-900 p-5 lg:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500 text-white">
            <Store size={26} />
          </div>
          <div>
            <p className="text-lg font-black">بازار المريخ</p>
            <p className="text-xs font-bold text-slate-500">
              {currentUser?.name}
            </p>
          </div>
        </div>

        <nav className="space-y-2">
          {modules.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold transition ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto p-5 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

const LoginPage: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6" dir="rtl">
    <div className="w-full max-w-md rounded-lg border border-slate-800 bg-slate-900 p-8 text-center">
      <Store className="mx-auto text-orange-400" size={44} />
      <h1 className="mt-5 text-3xl font-black text-white">بازار المريخ</h1>
      <p className="mt-3 text-slate-400">تسجيل الدخول متاح في النسخة الكاملة.</p>
    </div>
  </div>
);

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useStore();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

const PermissionGuard: React.FC<{
  children: React.ReactNode;
  module: ModuleType;
  type?: PermissionType;
}> = ({ children, module, type = "read" }) => {
  const { hasPermission, hasZoneAccess } = useStore();
  const hasAccess = hasPermission(module, type) && hasZoneAccess(module);

  if (!hasAccess) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center">
        <ShieldAlert size={48} className="text-red-500" />
        <h2 className="mt-6 text-3xl font-black text-white">
          غير مصرح لك بالدخول
        </h2>
        <p className="mt-2 max-w-md text-slate-400">
          لا يملك حسابك الصلاحية المطلوبة للوصول إلى وحدة {module}.
        </p>
      </div>
    );
  }

  return <>{children}</>;
};

const ShiftGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentShift } = useStore();

  if (!currentShift) {
    return (
      <Navigate
        to="/shifts"
        state={{ error: "يجب فتح وردية أولاً قبل الدخول لنقطة البيع" }}
        replace
      />
    );
  }

  return <>{children}</>;
};

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-center text-white">
          <div>
            <Lock className="mx-auto text-orange-400" size={42} />
            <h1 className="mt-4 text-2xl font-black">تعذر تحميل النظام</h1>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const ProtectedPage: React.FC<{
  module: ModuleType;
  title: string;
  requireShift?: boolean;
}> = ({ module, title, requireShift = false }) => {
  const content = <Page title={title} />;

  return (
    <PermissionGuard module={module}>
      {requireShift ? <ShiftGuard>{content}</ShiftGuard> : content}
    </PermissionGuard>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/price-check"
              element={<Page title={pageTitles["/price-check"]} />}
            />
            <Route
              path="/"
              element={
                <RequireAuth>
                  <Layout />
                </RequireAuth>
              }
            >
              <Route
                index
                element={
                  <ProtectedPage module="dashboard" title={pageTitles["/"]} />
                }
              />
              <Route
                path="pos"
                element={
                  <ProtectedPage
                    module="pos"
                    title={pageTitles["/pos"]}
                    requireShift
                  />
                }
              />
              <Route
                path="products"
                element={
                  <ProtectedPage
                    module="products"
                    title={pageTitles["/products"]}
                  />
                }
              />
              <Route
                path="adjustments"
                element={
                  <ProtectedPage
                    module="inventory_ops"
                    title={pageTitles["/adjustments"]}
                  />
                }
              />
              <Route
                path="barcodes"
                element={
                  <ProtectedPage
                    module="inventory_ops"
                    title={pageTitles["/barcodes"]}
                  />
                }
              />
              <Route
                path="promotions"
                element={
                  <ProtectedPage
                    module="inventory_ops"
                    title={pageTitles["/promotions"]}
                  />
                }
              />
              <Route
                path="sales"
                element={
                  <ProtectedPage module="sales" title={pageTitles["/sales"]} />
                }
              />
              <Route
                path="shifts"
                element={
                  <ProtectedPage
                    module="shifts"
                    title={pageTitles["/shifts"]}
                  />
                }
              />
              <Route
                path="treasury"
                element={
                  <ProtectedPage
                    module="treasury"
                    title={pageTitles["/treasury"]}
                  />
                }
              />
              <Route
                path="returns"
                element={
                  <ProtectedPage
                    module="sales"
                    title={pageTitles["/returns"]}
                  />
                }
              />
              <Route
                path="debts"
                element={
                  <ProtectedPage
                    module="financials"
                    title={pageTitles["/debts"]}
                  />
                }
              />
              <Route
                path="expenses"
                element={
                  <ProtectedPage
                    module="expenses"
                    title={pageTitles["/expenses"]}
                  />
                }
              />
              <Route
                path="customers"
                element={
                  <ProtectedPage
                    module="customers"
                    title={pageTitles["/customers"]}
                  />
                }
              />
              <Route
                path="purchases"
                element={
                  <ProtectedPage
                    module="suppliers"
                    title={pageTitles["/purchases"]}
                  />
                }
              />
              <Route
                path="reports"
                element={
                  <ProtectedPage
                    module="reports"
                    title={pageTitles["/reports"]}
                  />
                }
              />
              <Route
                path="insights"
                element={
                  <ProtectedPage
                    module="ai_insights"
                    title={pageTitles["/insights"]}
                  />
                }
              />
              <Route
                path="employees"
                element={
                  <ProtectedPage module="hr" title={pageTitles["/employees"]} />
                }
              />
              <Route
                path="roles"
                element={
                  <ProtectedPage module="users" title={pageTitles["/roles"]} />
                }
              />
              <Route
                path="logs"
                element={
                  <ProtectedPage module="users" title={pageTitles["/logs"]} />
                }
              />
              <Route
                path="settings"
                element={
                  <ProtectedPage
                    module="settings"
                    title={pageTitles["/settings"]}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </HashRouter>
      </StoreProvider>
    </ErrorBoundary>
  );
}
