<template>
  <div>
    <h1>Edit Problem</h1>
     <problem-form @createOrUpdate="createOrUpdate" :problem="this.problem"></problem-form>
  </div>
</template>

<script>
import ProblemForm from '../components/ProblemForm.vue';
import { api } from '../helpers/helpers';

export default {
  name: "edit",
  components: {
    'problem-form': ProblemForm
  },
  data: function() {
    return {
      problem: {
        Id: "",
        Description: "",
        Solution: "",
        Status: ""
      }
    };
  },
  async mounted(){
      this.problem = await api.getProblem(this.$route.params.id);
  },
  methods : {
    createOrUpdate: async function (problem){
      await api.updateProblem(problem);
      this.flash('Problem updated successfully!','success');
      // this.$router.push(`/problems/show/${problem._id}`);
      this.$router.push(`/problems`);
    }
  }
};
</script>

