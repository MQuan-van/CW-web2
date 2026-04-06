<template>
  <div class="home-wrapper">
    <div class="home-box">
      <h1 class="home-title">Welcome to Helpdesk Library</h1>

      <p class="home-text">
        This system helps users to solve their problems
      </p>

      <div class="home-actions">
        <router-link to="/register" class="ui positive large button">
          Register
        </router-link>

        <router-link to="/login" class="ui primary large button">
          Login
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'home'
};
</script>

<style scoped>
.home-wrapper {
  min-height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  background: linear-gradient(135deg, #f8fbff 0%, #eef5ff 100%);
}

.home-box {
  width: 100%;
  max-width: 760px;
  background: #ffffff;
  padding: 56px 44px;
  border-radius: 24px;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.10);
  border: 1px solid #e5e7eb;
  text-align: center;
}

.home-title {
  margin: 0 0 18px;
  color: #0f172a !important;
  font-size: 40px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.home-text {
  max-width: 560px;
  margin: 0 auto 32px;
  color: #475569 !important;
  font-size: 18px;
  line-height: 1.7;
}

.home-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.home-actions .button {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  min-width: 140px;
  height: 48px;
  border-radius: 14px !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  padding: 0 20px !important;
  line-height: 1 !important;
  text-align: center !important;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.10) !important;
  transition: all 0.2s ease !important;
}

.home-actions .button:hover {
  transform: translateY(-2px);
}

.home-actions .positive.button {
  background: #16a34a !important;
}

.home-actions .positive.button:hover {
  background: #15803d !important;
}

.home-actions .primary.button {
  background: #2563eb !important;
}

.home-actions .primary.button:hover {
  background: #1d4ed8 !important;
}

@media (max-width: 768px) {
  .home-wrapper {
    min-height: auto;
    padding: 24px 12px;
  }

  .home-box {
    padding: 36px 22px;
    border-radius: 18px;
  }

  .home-title {
    font-size: 30px;
  }

  .home-text {
    font-size: 16px;
    margin-bottom: 24px;
  }

  .home-actions {
    flex-direction: column;
  }

  .home-actions .button {
    width: 100%;
    max-width: 260px;
  }
}
</style>