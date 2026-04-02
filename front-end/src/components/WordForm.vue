<template>
  <form action="#" @submit.prevent="onSubmit">
    <p v-if="errorsPresent" class="error">Please fill out all fields!</p>
    <div class="ui labeled input fluid">
      <div class="ui label">
        Issue Code
      </div>
      <input type="text" placeholder="Enter Issue Code" v-model="word.Id" />
    </div>
    <div class="ui labeled input fluid">
      <div class="ui label">
         Description
      </div>
      <input type="text" placeholder="Enter Description" v-model="word.Description" />
      </div>
    <div class="ui labeled input fluid">
      <div class="ui label">
        Solution
      </div>
      <input type="text" placeholder="Enter Solution" v-model="word.Solution" />
    </div>
    <!-- <div class="ui labeled input fluid">
      <div class="ui label">
        Status
      </div>
      <input type="text" placeholder="Enter Status" v-model="word.Status" />
    </div> -->
    <div v-if="word && word._id" class="ui labeled input fluid">
      <div class="ui label">
        Status
      </div>
      <input type="text" placeholder="Enter Status" v-model="word.Status" />
    </div>

    <button class="positive ui button">Push</button>
  </form>
</template>
<script>
export default {
  name: 'WordForm',
     props: {
       word: {
         type : Object,
         required: false, 
         default: () => {
           return {
             Id: "",
             Description: "",
             Solution: "",
             Status: "Accept"
           };
         }
       }
     },
     data() {
       return {
         errorsPresent: false
      };

    // props: {
    //   word: {
    //     type: Object,
    //     required: false,
    //     default: () => {
    //       const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
    //       const isAdmin = currentUser && currentUser.role === 'admin';

    //       return {
    //         Id: "",
    //         Description: "",
    //         Solution: "",
    //         Status: isAdmin ? "Accept" : "Pending"
    //       };
    //     }
    //   }
    // },
    // data() {
    //   return {
    //     errorsPresent: false
    //   };
    },
     methods: {
        onSubmit: function() {
          console.log(this.word);
              if (this.word.Id === ''|| this.word.Description === '' || this.word.Solution === '' || this.word.Status === '') {
                  this.errorsPresent = true;
              } else {
                  this.$emit('createOrUpdate', this.word);
              }
          }
    }
}
</script>

