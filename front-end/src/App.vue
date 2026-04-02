<template>
  <div id="app">
    <div v-if="showNavbar" class="ui inverted segment navbar">
      <div class="ui center aligned container">
        <div class="ui large secondary inverted pointing menu compact">
          <router-link to="/words" exact class="item">
            List of Problems
          </router-link>

          <router-link v-if="isAdmin" to="/words/new" class="item">
            Add New Problem
          </router-link>

          <!-- User thường -->
          <router-link v-else to="/submit-problem" class="item">
            Submit New Problem
          </router-link>

          <a class="item" @click="logout">Logout</a>
        </div>
      </div>
    </div>

    <div class="ui text container">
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
}

.myFlash {
  width: 250px;
  margin: 10px;
  position: absolute;
  top: 50px;
  right: 0;
}

input {
  width: 300px;
}

div.label {
  width: 120px;
}

div.input {
  margin-bottom: 10px;
}

button.ui.button {
  margin-top: 15px;
  display: inline-block;
}
</style>