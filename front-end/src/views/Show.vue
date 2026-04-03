<template>
  <div class="show-page">
    <div class="page-actions">
      <router-link to="/words" class="back-btn">Back to List</router-link>
    </div>

    <div class="show-card">
      <h1>Problem Details</h1>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Issue Code
        </div>
        <input type="text" readonly :value="word.Id" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Description
        </div>
        <input type="text" readonly :value="word.Description" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Solution
        </div>
        <input type="text" readonly :value="word.Solution" />
      </div>

      <div class="ui labeled input fluid status-row">
        <div class="ui label">
          Status
        </div>
        <input type="text" readonly :value="word.Status" />
      </div>

      <div class="section-divider">
        <span>Submitter Details</span>
      </div>
      
      <div class="ui labeled input fluid">
        <div class="ui label">
          Submitted By
        </div>
        <input type="text" readonly :value="word.UserId" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Submitter's Name
        </div>
        <input type="text" readonly :value="word.fullName" />
      </div>
    </div>
  </div>
</template>
  
<script>
  import { api } from '../helpers/helpers';
  export default {
    name: "show",
    data() {
      return {
        word: {
          Id: "",
          Description: "",
          Solution: "",
          Status: "",
          UserId: "",
          fullName: ""
        },
      };
    },
    async mounted() {
      this.word = await api.getWord(this.$route.params.id); // co 5 cai
      // // const user = await api.getUser(this.word.UserId);
      // // this.word.fullName = user.fullName;
      console.log('word data:', this.word.UserId);
      const user = await api.getUser(this.word.UserId); 
      // this.word.fullName = user.fullName;
      console.log('User data:', user);
      this.word.fullName = user.fullName;
    }
  };
  </script>
  
 <style scoped>
.show-page {
  width: 100%;
  padding: 28px 16px 40px;
}

.show-card {
  max-width: 1100px;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  border: 1px solid #e5e7eb;
}

.show-card h1 {
  margin: 0 0 22px;
  font-size: 40px;
  font-weight: 800;
  color: #111827;
}

.page-actions {
  max-width: 1100px;
  margin: 0 auto 14px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 16px;
  border-radius: 12px;
  background: #2563eb;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid #2563eb;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: #1d4ed8;
  color: #ffffff;
  border-color: #1d4ed8;
  transform: translateY(-1px);
}

.ui.labeled.input.fluid {
  display: grid !important;
  grid-template-columns: 170px 1fr;
  align-items: stretch;
  width: 100% !important;
  margin-bottom: 14px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #dbe2ea;
  background: #ffffff;
}

.ui.labeled.input.fluid > .ui.label {
  display: flex !important;
  align-items: center;
  justify-content: flex-start;
  padding: 0 16px !important;
  margin: 0 !important;
  background: #f8fafc !important;
  color: #475569 !important;
  font-size: 15px;
  font-weight: 700;
  border: none !important;
  border-right: 1px solid #dbe2ea !important;
  box-shadow: none !important;
  min-height: 56px;
}

.ui.labeled.input.fluid > input {
  width: 100% !important;
  min-height: 56px;
  padding: 0 16px !important;
  border: none !important;
  border-radius: 0 !important;
  background: #ffffff !important;
  color: #111827 !important;
  font-size: 16px;
  font-weight: 500;
  box-sizing: border-box;
}

.ui.labeled.input.fluid > input[readonly] {
  cursor: default;
}

.ui.labeled.input.fluid:hover {
  border-color: #cbd5e1;
}

/* ĐỂ NGOÀI media query thì desktop mới ăn */
.ui.labeled.input.fluid.status-row > input {
  background: #dff3e7 !important;
  color: #15803d !important;
  font-weight: 700 !important;
}

@media (max-width: 768px) {
  .show-card {
    padding: 20px;
  }

  .show-card h1 {
    font-size: 30px;
  }

  .ui.labeled.input.fluid {
    grid-template-columns: 1fr;
  }

  .ui.labeled.input.fluid > .ui.label {
    border-right: none !important;
    border-bottom: 1px solid #dbe2ea !important;
    min-height: 46px;
  }

  .ui.labeled.input.fluid > input {
    min-height: 52px;
  }
}
.section-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0 16px;
}

.section-divider::before,
.section-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #10151c;
}

.section-divider span {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #101215;
  background: #ffffff;
  padding: 0 6px;
}
</style>