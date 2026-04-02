<template>
  <div class="ui segment">
    <h1 class="ui header">Login</h1>

    <form class="ui form" @submit.prevent="loginUser">
      <div class="field">
        <label>Email</label>
        <input v-model="user.email" type="email" placeholder="Enter your email" required />
      </div>

      <div class="field">
        <label>Password</label>
        <input v-model="user.password" type="password" placeholder="Enter your password" required />
      </div>

      <button class="ui primary button" type="submit">Login</button>
    </form>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'login',
  data() {
    return {
      user: {
        email: '',
        password: ''
      }
    };
  },
  methods: {
    async loginUser() {
      const userData = await api.login(this.user);
      if (!userData) return;
      localStorage.setItem('user', JSON.stringify(userData));
      this.flash('Login successful!', 'success');
      this.$router.push('/words');
    }
  }
};
</script>