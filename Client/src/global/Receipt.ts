export class Receipt {
    id: string;
    mimeType: string;
    size: number;
    fileName: string;
}

export interface NewReceipt {
    mimeType: string;
    fileName: string;
}
