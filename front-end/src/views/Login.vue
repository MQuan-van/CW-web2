<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <h1>Login</h1>
        <p>Access the Helpdesk Library system.</p>
      </div>

      <form class="login-form" @submit.prevent="loginUser">
        <div class="form-group">
          <label>Email</label>
          <input
            v-model="user.email"
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input
            v-model="user.password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>
        <button class="login-btn" type="submit">Login</button>
      </form>
    </div>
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
      this.$router.push('/problems');
    }
  }
};
</script>

<style scoped>
.login-page {
  min-height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  background: linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%);
}

.login-card {
  width: 100%;
  max-width: 460px;
  background: #ffffff;
  border-radius: 22px;
  padding: 34px 30px;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.10);
  border: 1px solid #e5e7eb;
}

.login-header {
  margin-bottom: 24px;
}

.login-header h1 {
  margin: 0 0 8px;
  font-size: 36px;
  font-weight: 700;
  color: #111827;
}

.login-header p {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
  line-height: 1.6;
}

.login-form {
  width: 100%;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

.form-group input {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  font-size: 15px;
  color: #111827;
  background: #f9fafb;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.form-group input::placeholder {
  color: #9ca3af;
}

.form-group input:focus {
  border-color: #2563eb;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.login-btn {
  width: 100%;
  height: 48px;
  margin-top: 8px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.login-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(37, 99, 235, 0.22);
}

.login-btn:active {
  transform: translateY(0);
}
</style>