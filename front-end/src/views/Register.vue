<template>
  <div class="ui segment">
    <h1 class="ui header">Register</h1>

    <form class="ui form" @submit.prevent="registerUser">
      <div class="field">
        <label>Full Name</label>
        <input v-model="user.fullName" type="text" placeholder="Enter your full name" required />
      </div>

      <div class="field">
        <label>Email</label>
        <input v-model="user.email" type="email" placeholder="Enter your email" required />
      </div>

      <div class="field">
        <label>Password</label>
        <input v-model="user.password" type="password" placeholder="Enter your password" required />
      </div>

      <button class="ui positive button" type="submit">Register</button>
    </form>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'register',
  data() {
    return {
      user: {
        fullName: '',
        email: '',
        password: '',
        role: 'user'
      }
    };
  },
  methods: {
    async registerUser() {
      const userData = await api.register(this.user);

      if (!userData) return;

      this.flash('Register successful!', 'success');
      this.$router.push('/login');
    }
  }
};
</script>