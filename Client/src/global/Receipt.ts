export class Receipt {
    id: string;
    mimeType: string;
    size: number;
    fileName: string;
}

export type NewReceipt = Omit<Receipt, 'id' | 'size'>;
