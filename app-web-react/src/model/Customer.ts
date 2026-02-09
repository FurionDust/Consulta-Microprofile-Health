
import type {PurchaseOrder} from "./PurchaseOrder.ts";

export interface Customer {

    id: number;

    name: string;

    email: string;

    purchaseOrders: Array<PurchaseOrder>;
}