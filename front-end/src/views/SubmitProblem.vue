<template>
  <div>
    <h1>Submit New Problem</h1>
    <form class="ui form" @submit.prevent="submitProblem">
      <div class="field">
        <label>Issue Code</label>
        <input type="text" v-model="problem.Id" placeholder="Enter issue code" />
      </div>

      <div class="field">
        <label>Description</label>
        <textarea v-model="problem.Description" placeholder="Describe the problem"></textarea>
      </div>
      <button class="ui primary button" type="submit">Submit</button>
    </form>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'submit-problem',
  data() {
    return {
      problem: {
        Id: '',
        Description: '',
        Solution: 'No solution yet',
        Status: 'Pending',
        UserId: '',
        fullName: ''
      }
    };
  },
  mounted() {
    const currentUser = JSON.parse(localStorage.getItem('user'));
    console.log('Current user:', currentUser);
    if (currentUser) {
      this.problem.UserId = currentUser._id || '';
      this.problem.fullName = currentUser.fullName || '';
    }
  },
  methods: {
    async submitProblem() {
      try {
        const currentUser = JSON.parse(localStorage.getItem('user') || 'null');

        this.problem.Status = 'Pending';
        // this.problem.UserId = currentUser ? currentUser._id : '';
        // this.problem.fullName = currentUser ? currentUser.fullName : '';
        // console.log('Problem submitted:', this.problem);
        await api.createWord(this.problem);
        this.flash('Problem submitted successfully!', 'success');
        this.$router.push('/words');
      } catch (error) {
        this.flash('Failed to submit problem.', 'error');
      }
    }
  }
};
</script>
