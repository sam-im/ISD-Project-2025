import { Request } from "express";

export class Receipt {
    id: string;
    mimeType: string;
    size: number;

    constructor(id: string, mimeType: string, size: number) {
        this.id = id;
        this.mimeType = mimeType;
        this.size = size;
    }

    static fromRow(r: any): Receipt {
        return new Receipt(
            r._id,
            r._mimetype,
            r._size
        );
    }
}

export type NewReceipt = Omit<Receipt, 'id' | 'size'> & {
    bytes: Uint8Array;
};

export const newReceiptfromBody = (req: Request): NewReceipt | null => {
    const file = (req as any).file as Express.Multer.File | undefined;

    if (!file
        || file.mimetype !== 'application/pdf'
       ){
        return null;
    }

    return {
        mimeType: file.mimetype,
        bytes: new Uint8Array(file.buffer)
    }
};
