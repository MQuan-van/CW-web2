<template>
  <div class="ui segment">
    <h2 class="ui header">Logging out...</h2>
  </div>
</template>

<script>
export default {
  name: 'logout',
  created() {
    localStorage.removeItem('user');
    this.flash('Logged out successfully!', 'success');
    this.$router.replace('/home');
  }
};
</script>