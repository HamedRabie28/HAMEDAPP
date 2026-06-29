export interface Product {
  barcode: string;
  name: string;
  price: number; // Selling Price
  costPrice: number; // Buying Price (Weighted Average Cost)
  category?: string;
  unit?: string; // e.g., Piece, Kg, Box
  stock: number;
  minStock: number;
}

export interface CartItem extends Product {
  quantity: number;
  total: number;
  scanOrder: number;
  discount?: number;
  originalPrice?: number;
}

export interface SaleItem {
  barcode: string;
  name: string;
  price: number; // Selling Price at moment of sale
  costPrice: number; // Cost Price at moment of sale (Crucial for profit calc)
  quantity: number;
  total: number; // quantity * price
  totalCost: number; // quantity * costPrice
  profit: number; // total - totalCost
}

export interface Sale {
  id: string;
  date: string; // ISO String
  totalAmount: number; // Revenue (After discount)
  subTotal: number; // Before discount
  discount: number; // Discount amount
  totalCost: number; // COGS (Cost of Goods Sold)
  netProfit: number; // Gross Profit from this sale
  totalItems: number;
  items: SaleItem[];
  cashier: string;
  shiftId?: string;
  customerId?: string;
  isReturn?: boolean;
  originalSaleId?: string;
  returnReason?: string; // New: Reason for return
  notes?: string;
}

export interface PosState {
  items: CartItem[];
  totalAmount: number;
  totalCount: number;
  totalQuantity: number;
}

export interface StoreSettings {
  storeName: string;
  storeAddress: string;
  phone: string;
  // taxRate removed
  footerMessage: string;
  currency: string;
  printerWidth: "80mm" | "58mm";
  printerName?: string;
  autoPrint: boolean;
  showLogo: boolean;
  headerAlignment: "center" | "right" | "left";
  theme: "mars" | "ocean" | "midnight" | "forest";
  soundEnabled: boolean;
  soundVolume: number;
  soundPack: "mars" | "classic" | "zen";
}

// --- NEW PERMISSIONS SYSTEM (EXPANDED) ---
export type PermissionType = "read" | "write" | "delete" | "export";

// Comprehensive list of all app modules/pages
export type ModuleType =
  | "dashboard" // Main Dashboard
  | "pos" // Point of Sale
  | "sales" // Sales History
  | "shifts" // Shift Management
  | "financials" // Debts & Payments
  | "treasury" // Treasury (Safe) Management - NEW
  | "expenses" // Expenses
  | "products" // Product List
  | "inventory_ops" // Adjustments, Barcodes, Promotions
  | "suppliers" // Purchases & Suppliers
  | "customers" // Customer Database
  | "hr" // Employees
  | "reports" // Analytics
  | "ai_insights" // Smart Insights
  | "users" // Roles & Logs (Security)
  | "settings"; // System Settings

export interface Role {
  id: string;
  name: string;
  description: string;
  isSystem?: boolean; // Cannot be deleted
  permissions: Record<ModuleType, PermissionType[]>;
  allowedZones?: string[];
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: "admin" | "cashier" | string; // Backward compatibility + custom roles
  roleId?: string; // Link to Role ID
  pin?: string;
  zone?: string;
  zones?: string[];
}

export interface Shift {
  id: string;
  cashierId: string;
  cashierName: string;
  startTime: string;
  endTime?: string;
  durationHours?: number; // 8 or 12
  expectedEndTime?: string; // Calculated based on duration
  startCash: number;
  totalSalesCash: number;
  totalReturnsCash: number;
  totalExpensesCash: number;
  endCash?: number;
  variance?: number;
  status: "open" | "closed";
}

export interface TreasuryTransaction {
  id: string;
  date: string;
  type: "deposit" | "withdrawal" | "shift_close";
  amount: number;
  netProfit?: number; // Added: Tracks real profit (Sales Profit - Cost) for this transaction
  description: string;
  category: string; // e.g., "Shift Revenue", "Supplier Payment", "External Deposit"
  performedBy: string;
  relatedId?: string; // Shift ID, Supplier ID, etc.
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  totalSpent: number;
  loyaltyPoints: number;
  lastVisit: string;
  notes?: string;
  balance?: number;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  contactPerson: string;
  address?: string;
  balance?: number;
}

export interface PurchaseItem {
  barcode: string;
  name: string;
  costPrice: number;
  quantity: number;
  total: number;
}

export interface PurchaseInvoice {
  id: string;
  supplierId: string;
  supplierName: string;
  date: string;
  items: PurchaseItem[];
  subTotal: number; // Sum of items before discount
  discount: number; // Discount on invoice
  totalAmount: number; // Final amount to pay (Subtotal - Discount)
  paidAmount: number; // Amount paid upfront
  remainingAmount: number; // Added to supplier debt
  status: "received";
  notes?: string;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  recordedBy: string;
  shiftId?: string;
}

export interface InventoryAdjustment {
  id: string;
  date: string;
  type: "damage" | "expiry";
  status: "completed" | "pending_replacement" | "replaced"; // New status field
  items: {
    barcode: string;
    name: string;
    quantity: number;
    cost: number;
  }[];
  totalLoss: number; // If replaced, this effectively becomes 0 or handled differently
  notes?: string;
  recordedBy: string;
}

export interface Promotion {
  id: string;
  name: string;
  productBarcode: string;
  productName: string;
  type: "percentage" | "fixed_amount";
  value: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface AuditLog {
  id: string;
  action: string;
  details: string;
  user: string;
  role: string;
  timestamp: string;
  severity: "info" | "warning" | "danger";
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  phone: string;
  baseSalary: number;
  joinDate: string;
  isActive: boolean;
  attendanceLog: { date: string; status: "present" | "absent" | "late" }[];
}

export interface OnlineOrder {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  totalAmount: number;
  status: "pending" | "preparing" | "out_for_delivery" | "delivered";
  items: CartItem[];
  date: string;
  driverName?: string;
}
