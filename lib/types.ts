export interface Product {
    id: number;
    name: string;
    retailPrice: number;
    costPrice: number;
    quantity: number;
    lowInventoryAlert?: number;
    description: string | null;
    category: string;
    updatedAt: string;
    createdAt: string;
}