import { Request } from "express";
import { isUint8Array } from "util/types";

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
    const {
        mimeType,
        bytes
    } = req.body;

    if (typeof(mimeType) === 'string' // TODO
        && mimeType.length < 30
        && isUint8Array(bytes)
        && bytes.length < 10 * 1024 * 1024
       )
    {
        return {
            mimeType: mimeType,
            bytes: bytes
        };
    }
    console.log('Invalid input');
    return null;
};
