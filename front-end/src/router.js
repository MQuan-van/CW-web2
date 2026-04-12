import Vue from 'vue';
import Router from 'vue-router';
import Home from './views/Home.vue';
import Problem from './views/Problems.vue';
import New from './views/New.vue';
import Show from './views/Show.vue';
import Edit from './views/Edit.vue';
import Login from './views/Login.vue';
import Register from './views/Register.vue';
import Logout from './views/Logout.vue';
import SubmitProblem from './views/SubmitProblem.vue';
import User_Manage from './views/User_Manage.vue';
import ContactAdmin from './views/ContactAdmin.vue';
import AdminMessages from './views/AdminMessages.vue';
import AdminMessageDetail from './views/AdminMessageDetail.vue';
import MyMessages from './views/MyMessages.vue';

Vue.use(Router);

const router = new Router({
  mode: 'history',
  routes: [
    {
      path: '/',
      redirect: '/home'
    },
    {
      path: '/home',
      name: 'home',
      component: Home
    },
    {
      path: '/problems',
      name: 'problems',
      component: Problem,
      meta: { requiresAuth: true }
    },
    {
      path: '/problems/new',
      name: 'new',
      component: New,
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/submit-problem',
      name: 'submit-problem',
      component: SubmitProblem,
      meta: { requiresAuth: true }
    },
    {
      path: '/problems/show/:id',
      name: 'show',
      component: Show,
      meta: { requiresAuth: true }
    },
    {
      path: '/problems/edit/:id',
      name: 'edit',
      component: Edit,
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    },
    {
      path: '/register',
      name: 'register',
      component: Register
    },
    {
      path: '/logout',
      name: 'logout',
      component: Logout
    },
    {
      path:'/users',
      name:'users',
      component : User_Manage,
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    // Messaging routes
    {
      path: '/contact-admin',
      name: 'contact-admin',
      component: ContactAdmin,
      meta: { requiresAuth: true }
    },
    {
      path: '/admin/messages',
      name: 'admin-messages',
      component: AdminMessages
    },
    {
      path: '/my-messages',
      name: 'my-messages',
      component: MyMessages
    },
    {
      path: '/admin/messages/:id',
      name: 'admin-message-detail',
      component: AdminMessageDetail
    },
  ]
});

router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isLoggedIn = !!user;
  const isAdmin = user && user.role === 'admin';

  if (to.matched.some(record => record.meta.requiresAuth) && !isLoggedIn) {
    return next('/login');
  }

  if (to.matched.some(record => record.meta.requiresAdmin) && !isAdmin) {
    return next('/problems');
  }
  if (to.meta.requiresAuth && !user) {
    return next('/login');
  }

  if (to.meta.requiresAdmin && (!user || user.role !== 'admin')) {
    return next('/problems');
  }

  next();
});

export default router;