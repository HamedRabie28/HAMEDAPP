import React from "react";
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { StoreProvider, useStore } from "./context/StoreContext";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { PosPage } from "./pages/PosPage";
import { ProductsPage } from "./pages/ProductsPage";
import { SalesPage } from "./pages/SalesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { LoginPage } from "./pages/LoginPage";
import { ReportsPage } from "./pages/ReportsPage";
import { ShiftPage } from "./pages/ShiftPage";
import { CustomersPage } from "./pages/CustomersPage";
import { PurchasesPage } from "./pages/PurchasesPage";
import { ExpensesPage } from "./pages/ExpensesPage";
import { ReturnsPage } from "./pages/ReturnsPage";
import { InventoryAdjustmentPage } from "./pages/InventoryAdjustmentPage";
import { BarcodeGeneratorPage } from "./pages/BarcodeGeneratorPage";
import { PromotionsPage } from "./pages/PromotionsPage";
import { AuditLogsPage } from "./pages/AuditLogsPage";
import { DebtsPage } from "./pages/DebtsPage";
import { PriceCheckerPage } from "./pages/PriceCheckerPage";
import { EmployeesPage } from "./pages/EmployeesPage";
import { SmartInsightsPage } from "./pages/SmartInsightsPage";
import { RolesPage } from "./pages/RolesPage";
import { TreasuryPage } from "./pages/TreasuryPage";
import { ErrorBoundary, SystemGuardOverlay } from "./components/SystemGuard";
import { ModuleType, PermissionType } from "./types";
import { ShieldAlert, Lock } from "lucide-react";

// Authentication Guard
interface RequireAuthProps {
  children: React.ReactNode;
}

const RequireAuth: React.FC<RequireAuthProps> = ({ children }) => {
  const { currentUser } = useStore();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// Permission Guard (The Matrix Defender)
interface PermissionGuardProps {
  children: React.ReactNode;
  module: ModuleType;
  type?: PermissionType;
}

const PermissionGuard: React.FC<PermissionGuardProps> = ({
  children,
  module,
  type = "read",
}) => {
  const { hasPermission, hasZoneAccess } = useStore();
  const hasAccess = hasPermission(module, type) && hasZoneAccess(module);

  if (!hasAccess) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-slate-950 text-slate-400 p-8 text-center animate-in zoom-in">
        <div className="w-24 h-24 bg-red-900/10 rounded-full flex items-center justify-center mb-6 border-4 border-red-900/20 shadow-xl shadow-red-900/10">
          <ShieldAlert size={48} className="text-red-500" />
        </div>
        <h2 className="text-3xl font-black text-white mb-2">
          غير مصرح لك بالدخول
        </h2>
        <p className="text-lg font-medium text-slate-500 max-w-md">
          عفواً، حسابك لا يملك الصلاحية أو المنطقة المطلوبة للوصول إلى وحدة "
          {module}". يرجى مراجعة المسؤول.
        </p>
        <div className="mt-8 px-6 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-600">
          Error: ACCESS_DENIED_POLICY_STRICT
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

// --- NEW: SHIFT GUARD (Forces Shift Open for POS) ---
const ShiftGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentShift } = useStore();

  if (!currentShift) {
    // Redirect to Shift Page if no shift is open
    // We can use state to show a message on the destination page if needed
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

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <HashRouter>
          <SystemGuardOverlay />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/price-check" element={<PriceCheckerPage />} />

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
                  <PermissionGuard module="dashboard">
                    <Dashboard />
                  </PermissionGuard>
                }
              />

              {/* POS Module - NOW PROTECTED BY SHIFT GUARD */}
              <Route
                path="pos"
                element={
                  <PermissionGuard module="pos">
                    <ShiftGuard>
                      <PosPage />
                    </ShiftGuard>
                  </PermissionGuard>
                }
              />

              {/* Products & Inventory */}
              <Route
                path="products"
                element={
                  <PermissionGuard module="products">
                    <ProductsPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="adjustments"
                element={
                  <PermissionGuard module="inventory_ops">
                    <InventoryAdjustmentPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="barcodes"
                element={
                  <PermissionGuard module="inventory_ops">
                    <BarcodeGeneratorPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="promotions"
                element={
                  <PermissionGuard module="inventory_ops">
                    <PromotionsPage />
                  </PermissionGuard>
                }
              />

              {/* Sales & Financials */}
              <Route
                path="sales"
                element={
                  <PermissionGuard module="sales">
                    <SalesPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="shifts"
                element={
                  <PermissionGuard module="shifts">
                    <ShiftPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="treasury"
                element={
                  <PermissionGuard module="treasury">
                    <TreasuryPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="returns"
                element={
                  <PermissionGuard module="sales">
                    <ReturnsPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="debts"
                element={
                  <PermissionGuard module="financials">
                    <DebtsPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="expenses"
                element={
                  <PermissionGuard module="expenses">
                    <ExpensesPage />
                  </PermissionGuard>
                }
              />

              {/* Suppliers & Customers */}
              <Route
                path="customers"
                element={
                  <PermissionGuard module="customers">
                    <CustomersPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="purchases"
                element={
                  <PermissionGuard module="suppliers">
                    <PurchasesPage />
                  </PermissionGuard>
                }
              />

              {/* Reports & AI */}
              <Route
                path="reports"
                element={
                  <PermissionGuard module="reports">
                    <ReportsPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="insights"
                element={
                  <PermissionGuard module="ai_insights">
                    <SmartInsightsPage />
                  </PermissionGuard>
                }
              />

              {/* Management & Security */}
              <Route
                path="employees"
                element={
                  <PermissionGuard module="hr">
                    <EmployeesPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="roles"
                element={
                  <PermissionGuard module="users">
                    <RolesPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="logs"
                element={
                  <PermissionGuard module="users">
                    <AuditLogsPage />
                  </PermissionGuard>
                }
              />
              <Route
                path="settings"
                element={
                  <PermissionGuard module="settings">
                    <SettingsPage />
                  </PermissionGuard>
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
