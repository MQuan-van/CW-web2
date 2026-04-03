<template>
  <div class="form-page">
    <div class="page-actions">
    <router-link to="/words" class="back-btn">Back to List</router-link>
    </div>
    <form action="#" @submit.prevent="onSubmit" class="problem-form">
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
        <div v-if="word && word._id" class="ui labeled input fluid">
      <div class="ui label">
        Status
      </div>
      <select v-model="word.Status" class="ui dropdown">
        <option value="Pending">Pending</option>
        <option value="Accept">Accept</option>
        <option value="Denied">Denied</option>
      </select>
      </div>


      <button class="positive ui button submit-btn">Push</button>
    </form>
  </div>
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
            Status: "Accept",
            UserId: ""  
           };
         }
       }
     },
     data() {
       return {
         errorsPresent: false
      };
    },
    methods: {
        onSubmit: function() {
          console.log(this.word);
              if (
              this.word.Id === ''|| 
              this.word.Description === '' ||
              this.word.Solution === '' ||
              this.word.Status === '' ||
              this.word.UserId === ''||
              this.word.fullName === ''
            ){
                  this.errorsPresent = true;
              } else {
                  this.$emit('createOrUpdate', this.word);
              }
          }
    }
}
</script>

<style scoped>
.problem-form {
  max-width: 680px;
  width: 100%;
  margin: 32px auto;
  padding: 24px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  border: 1px solid #f1f1f1;
}

.ui.labeled.input.fluid {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  width: 100% !important;
  margin-bottom: 18px;
}

.ui.labeled.input.fluid > .ui.label {
  display: block !important;
  width: 100% !important;
  margin-bottom: 8px !important;
  padding: 0 !important;
  background: transparent !important;
  color: #444 !important;
  font-size: 14px;
  font-weight: 600;
  border: none !important;
  box-shadow: none !important;
}

.ui.labeled.input.fluid > input,
.ui.labeled.input.fluid > select {
  width: 100% !important;
  min-height: 46px;
  padding: 12px 14px !important;
  border: 1px solid #dcdcdc !important;
  border-radius: 12px !important;
  font-size: 15px;
  background: #fafafa !important;
  outline: none;
  box-sizing: border-box;
}

.ui.labeled.input.fluid > input:focus,
.ui.labeled.input.fluid > select:focus {
  border-color: #2185d0 !important;
  background: #fff !important;
  box-shadow: 0 0 0 3px rgba(33, 133, 208, 0.12) !important;
}

.error {
  margin-bottom: 16px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #fff6f6;
  color: #d01919;
  border: 1px solid #f3caca;
  font-size: 14px;
}

button.ui.button,
button.positive.ui.button {
  width: 100%;
  margin-top: 10px;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
}
.form-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 18px;
}

.back-btn {
  flex: 0.35;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 22px;
  border-radius: 14px;
  background: #ffffff;
  color: #374151;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid #d1d5db;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.back-btn:hover {
  background: #dbeafe;
  color: #1e40af;
  border-color: #93c5fd;
  transform: translateY(-1px);
}
.form-page {
  max-width: 680px;
  margin: 32px auto;
}

.page-actions {
  display: flex;
  align-items: center;
  margin-bottom: 14px;
}
</style>