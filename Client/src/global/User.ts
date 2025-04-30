import { CurrencyCtrl } from "../resources/CurrencyCtrl";
import { Currency } from "./Currency";

export class User {
    id: number;
    username: string;
    prefCurrency?: Currency;

    static fromDTO(dto: UserDTO): User {
        const user = new User;
        user.id = dto.id;
        user.username = dto.username;
        user.prefCurrency = dto.prefCurrencyId
            ? CurrencyCtrl.fromId(dto.prefCurrencyId)
            : null;
        return user;
    }

    toDTO(): UserDTO {
        const dto: UserDTO = {
            id: this.id,
            username: this.username,
        };
        if (this.prefCurrency) {
            dto.prefCurrencyId = this.prefCurrency.id;
        }
        return dto;
    }
}

export interface UserDTO {
    id: number;
    username: string;
    prefCurrencyId?: number;
}

export type NewUser = Omit<UserDTO, 'id'> & {
    password: string;
};
