<template>
  <div class="register-page">
    <div class="register-card">
      <h1 class="register-title">Register</h1>
      <form class="register-form" @submit.prevent="registerUser">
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

<style scoped>
.register-page {
  min-height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  background: linear-gradient(135deg, #f8fbff 0%, #eef5ff 100%);
}

.register-card {
  width: 100%;
  max-width: 520px;
  background: #ffffff;
  border-radius: 24px;
  padding: 38px 32px;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.10);
  border: 1px solid #e5e7eb;
}

.register-title {
  margin: 0 0 8px;
  font-size: 34px;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  text-align: center;
}

.register-subtitle {
  margin: 0 0 28px;
  font-size: 15px;
  line-height: 1.6;
  color: #64748b;
  text-align: center;
}

.register-form .field {
  margin-bottom: 18px;
}

.register-form label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #334155;
}

.register-form input {
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border: 1px solid #dbe2ea;
  border-radius: 14px;
  background: #ffffff;
  color: #111827;
  font-size: 15px;
  font-weight: 500;
  box-sizing: border-box;
  outline: none;
  transition: all 0.2s ease;
}

.register-form input::placeholder {
  color: #94a3b8;
}

.register-form input:focus {
  border-color: #60a5fa;
  box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.12);
}

.register-btn {
  width: 100%;
  height: 52px;
  margin-top: 8px;
  border: none;
  border-radius: 14px;
  background: #16a34a;
  color: #ffffff;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 10px 24px rgba(22, 163, 74, 0.18);
}

.register-btn:hover {
  background: #15803d;
  transform: translateY(-1px);
}

.register-btn:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .register-page {
    min-height: auto;
    padding: 24px 12px;
  }

  .register-card {
    padding: 28px 20px;
    border-radius: 18px;
  }

  .register-title {
    font-size: 28px;
  }

  .register-subtitle {
    font-size: 14px;
    margin-bottom: 22px;
  }

  .register-form input,
  .register-btn {
    height: 48px;
  }
}
</style>