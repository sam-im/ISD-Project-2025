import { ExpensesView } from './views/expenses_view';

export class MyApp {
    static routes = [
        {
            path: '',
            component: ExpensesView,
            title: 'Expenses'
        },
    ];
}
