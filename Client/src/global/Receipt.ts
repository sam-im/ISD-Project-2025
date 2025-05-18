export class Receipt {
    id: string;
    mimeType: string;
    size: number;
}

export type NewReceipt = Omit<Receipt, 'id' | 'size' | 'mimeType'> & {
    file: File;
};
