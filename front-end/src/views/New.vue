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

  methods: {
    createOrUpdate: async function(problem){
      const res = await api.createProblem(problem);
      this.flash('Problem created successfully!','success');
      this.$router.push(`/problems/`);
    }
  }
};
</script> 
