import { Expenses } from './views/Expenses';
import { Login } from './views/Login';
import { Categories } from './views/Categories';
import { ExpenseView } from './views/ExpenseView';
import { GroupView } from './views/GroupView';
import { Groups } from './views/Groups';

export class MyApp {
    static routes = [
        {
            path: 'login',
            component: Login,
            title: 'Login'
        },
        {
            path: '',
            component: Expenses,
            title: 'Expenses'
        },
        {
            path: 'expenses/:kind/:id',
            component: Expenses,
            title: 'Expenses'
        },
        {
            path: 'categories',
            component: Categories,
            title: 'Categories'
        },
        {
            path: 'expense/:id',
            component: ExpenseView,
            title: 'View Expense'
        },
        {
            path: 'group/:id',
            component: GroupView,
            title: 'View Group'
        },
        {
            path: 'groups',
            component: Groups,
            title: 'My Groups'
        }
    ];
}
