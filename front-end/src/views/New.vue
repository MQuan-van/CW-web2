<template>
  <div>
     <problem-form @createOrUpdate="createOrUpdate"></problem-form>
  </div>
</template>

<script>
import  ProblemForm from '../components/ProblemForm.vue';
import { api } from '../helpers/helpers';

export default {
  name: "new-issue",
  components: {
    'problem-form': ProblemForm
  },

  // methods: {
  //   createOrUpdate: async function(problem){
  //     const res = await api.createProblem(problem);
  //     console.log(res);
  //     this.flash('Problem created successfully!','success');
  //     this.$router.push(`/problems/`);
  //   }
  // }
  methods: {
  async createOrUpdate(problem) {
    try {
      const currentUser = JSON.parse(localStorage.getItem('user'));
      console.log('Current user:', currentUser);

      if (currentUser) {
        problem.UserId = currentUser._id || '';
        problem.fullName = currentUser.fullName || '';
      }

      console.log('Problem before create:', problem);

      await api.createProblem(problem);
      this.$router.push('/problems');
    } catch (error) {
      console.error(error);
    }
  }
}
};
</script> 
