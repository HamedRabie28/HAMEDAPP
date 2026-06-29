
import { Product } from './types';

// Initial Empty State - The app will load from LocalStorage or start fresh.
// This allows for a "Real Database" feel where data persists but starts empty if new.
export const MOCK_DB: Record<string, Product> = {};
