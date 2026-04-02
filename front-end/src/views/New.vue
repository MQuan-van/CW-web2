<template>
  <div>
     <word-form @createOrUpdate="createOrUpdate"></word-form>
  </div>
</template>

<script>
import  WordForm from '../components/WordForm.vue';
import { api } from '../helpers/helpers';

export default {
  name: "new-issue",
  components: {
    'word-form': WordForm
  },

  methods: {
    createOrUpdate: async function(word){
      const res = await api.createWord(word);
      this.flash('Word created successfully!','success');
      this.$router.push(`/words/`);
    }
  }
};
</script> 
