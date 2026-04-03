<template>
  <div class="form-page">
    <div class="page-actions">
      <router-link to="/problems" class="back-btn">Back to List</router-link>
    </div>

    <form action="#" @submit.prevent="onSubmit" class="problem-form">
      <p v-if="errorsPresent" class="error">Please fill out all fields!</p>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Issue Code
        </div>
        <input
          type="text"
          placeholder="Enter Issue Code"
          v-model="problem.Id"
        />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Description
        </div>
        <input
          type="text"
          placeholder="Enter Description"
          v-model="problem.Description"
        />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Solution
        </div>
        <input
          type="text"
          placeholder="Enter Solution"
          v-model="problem.Solution"
        />
      </div>

      <div v-if="problem && problem._id" class="ui labeled input fluid">
        <div class="ui label">
          Status
        </div>
        <select v-model="problem.Status" class="ui dropdown">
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
  name: 'ProblemForm',
  props: {
    problem: {
      type: Object,
      required: false,
      default: () => {
        return {
          Id: '',
          Description: '',
          Solution: '',
          Status: 'Accept'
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
    onSubmit() {
      if (
        this.problem.Id === '' ||
        this.problem.Description === '' ||
        this.problem.Solution === ''
      ) {
        this.errorsPresent = true;
        return;
      }

      if (this.problem._id && this.problem.Status === '') {
        this.errorsPresent = true;
        return;
      }

      this.errorsPresent = false;
      this.$emit('createOrUpdate', this.problem);
    }
  }
};
</script>

<style scoped>
.form-page {
  max-width: 760px;
  margin: 32px auto;
  padding: 0 16px;
}

.page-actions {
  display: flex;
  align-items: center;
  margin-bottom: 14px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 16px;
  border-radius: 12px;
  background: #ffffff;
  color: #374151;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid #d1d5db;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: #f9fafb;
  color: #111827;
  border-color: #9ca3af;
  transform: translateY(-1px);
}

.problem-form {
  width: 100%;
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

.submit-btn {
  width: 100%;
  margin-top: 10px;
  padding: 13px 16px !important;
  border-radius: 12px !important;
  font-size: 15px !important;
  font-weight: 700 !important;
}
</style>