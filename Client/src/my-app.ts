import { Expenses } from './views/Expenses';
import { Login } from './views/Login';
import { Categories } from './views/Categories';
import { ExpenseView } from './views/ExpenseView';
import { GroupView } from './views/GroupView';
import { Groups } from './views/Groups';
import { Register } from './views/Register';
import { Settings } from './views/Settings';

export class MyApp {
    static routes = [
        {
            path: 'login',
            component: Login,
            title: 'Login'
        },
        {
            path: 'register',
            component: Register,
            title: 'Register'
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
            path: 'categories/:kind/:id',
            component: Categories,
            title: 'Categories'
        },
        {
            path: 'categories',
            component: Categories,
            title: 'Categories'
        },
        {
            path: 'expense/:kind/:owner_id/:id',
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
        },
        {
            path: 'settings',
            component: Settings,
            title: 'User Settings'
        }
    ];
}
