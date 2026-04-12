<template>
  <div id="app">
    <div v-if="showNavbar" class="ui inverted segment navbar">
      <div class="ui fluid container app-shell">
        <div class="ui large secondary inverted pointing menu app-menu">
          
          <router-link to="/problems" exact class="item">
            List of Problems
          </router-link>

          <router-link v-if="isAdmin" to="/problems/new" class="item">
            Add New Problem
          </router-link>

          <router-link v-if="isAdmin" to="/users" class="item">
            Manage Users
          </router-link> 
          
          <router-link v-if="isAdmin" to="/admin/messages" class="item">
            Admin Messages  
          </router-link>


          <!-- User thường -->
          <router-link v-else to="/submit-problem" class="item">
            Submit New Problem
          </router-link>

          <router-link v-if="!isAdmin" to="/contact-admin" class="item">
            Contact Admin   
          </router-link>

          <router-link v-if="!isAdmin" to="/my-messages" class="item nav-item">
            My Messages
          </router-link>

          <div class ="right menu nav-right"> 
            <div class = "item user-fullname" v-if="user && user.fullName">
              {{ user.fullName }}
            </div>
            <a class="item" @click="logout">Logout</a>
          </div>
        </div>
      </div>
    </div>
    <div class="ui fluid container app-shell">
  <flash-message class="myFlash"></flash-message>
  <div class="ui one column grid">
    <div class="column">
      <router-view />
    </div>
  </div>
</div>
  </div>
</template>

<script>
import { RouterLink } from 'vue-router';
import router from './router';
export default {
  name: 'app',
  data() {
    return {
      user: null
    };
  },
  computed: {
    
    isLoggedIn() {
      return !!this.user;
    },
    isAdmin() {
      return this.user && this.user.role === 'admin';
    },
    showNavbar() {
      const hiddenRoutes = ['/', '/home', '/login', '/register'];
      return this.isLoggedIn && !hiddenRoutes.includes(this.$route.path);
    }
  },
  watch: {
    '$route'(to, from) {
      this.loadUser();
    }
  },
  methods: {
    loadUser() {
      const data = localStorage.getItem('user');
      this.user = data ? JSON.parse(data) : null;
    },
    logout() {
      localStorage.removeItem('user');
      this.flash('Logged out successfully!', 'success');
      this.$router.push('/home');
    }
  }
};
</script>

<style>
#app > div.navbar {
  margin-bottom: 1.5em;
  border-radius: 0 !important;
  border: none !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18) !important;
  background: linear-gradient(90deg, #0f172a 0%, #111827 45%, #1f2937 100%) !important;
}

.app-shell {
  width: 100%;
  padding-left: 18px;
  padding-right: 18px;
  box-sizing: border-box;
}

.app-menu {
  width: 100%;
  min-height: 64px;
  display: flex !important;
  align-items: center !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

.app-menu .item.nav-item {
  color: #f8fafc !important;
  font-weight: 500;
  border-radius: 10px !important;
  transition: all 0.2s ease;
}

.app-menu .item.nav-item:hover {
  background: rgba(255, 255, 255, 0.08) !important;
  color: #ffffff !important;
}

.app-menu .right.menu.nav-right {
  margin-left: auto !important;
  display: flex !important;
  align-items: center !important;
  gap: 10px;
}

.user-fullname {
  display: flex !important;
  align-items: center !important;
  height: 40px;
  color: #ffffff !important;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 999px;
  padding: 0 16px !important;
  margin: 0 !important;
  cursor: default;
}

.logout-btn {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  height: 40px;
  color: #ffffff !important;
  font-weight: 600 !important;
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
  border-radius: 999px !important;
  padding: 0 18px !important;
  margin: 0 !important;
  transition: all 0.2s ease;
}

.logout-btn:hover {
  background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(220, 38, 38, 0.28);
}
.myFlash {
  width: 320px;
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 99999;
  margin: 0 !important;
}

</style>