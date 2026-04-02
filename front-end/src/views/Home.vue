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
  margin-top: 60px;
  display: flex;
  justify-content: center;
}

.home-box {
  width: 100%;
  max-width: 700px;
  background: #ffffff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.home-title {
  color: #222222 !important;
  font-size: 32px;
  margin-bottom: 20px;
}

.home-text {
  color: #444444 !important;
  font-size: 17px;
  line-height: 1.6;
  margin-bottom: 30px;
}

.home-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>