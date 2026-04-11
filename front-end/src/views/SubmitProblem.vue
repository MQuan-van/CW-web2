<template>
  <div class="submit-problem-page">
    <div class="submit-problem-card">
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
        <div class="submit-problem-actions">
            <button class="submit-btn" type="submit">Submit</button>
            <router-link to="/problems" class="back-btn">
              Back to Problems
            </router-link>
          </div>
    </form>
    </div>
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
        await api.createProblem(this.problem);
        this.flash('Problem submitted successfully!', 'success');
        this.$router.push('/problems');
      } catch (error) {
        this.flash('Failed to submit problem.', 'error');
      }
    }
  }
};
</script>
<style scoped>
.submit-problem-page {
  min-height: 100vh;
  padding: 42px 20px;
  background: linear-gradient(180deg, #f4f7fb 0%, #eef2f7 100%);
}

.submit-problem-card {
  max-width: 900px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e4ebf3;
  border-radius: 22px;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
  padding: 34px 32px;
}

.submit-problem-title {
  margin: 0 0 10px 0;
  font-size: 2rem;
  font-weight: 700;
  color: #14213d;
  letter-spacing: -0.02em;
}

.submit-problem-subtitle {
  margin: 0 0 28px 0;
  font-size: 0.98rem;
  line-height: 1.6;
  color: #64748b;
}

.submit-problem-form .field {
  margin-bottom: 22px;
}

.submit-problem-form label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.96rem;
  font-weight: 600;
  color: #1e293b;
}

.submit-problem-form input[type="text"],
.submit-problem-form textarea {
  width: 100%;
  padding: 14px 16px;
  font-size: 0.96rem;
  color: #1e293b;
  background: #f8fafc;
  border: 1px solid #d9e3ee;
  border-radius: 12px;
  outline: none;
  transition: all 0.2s ease;
  box-sizing: border-box;
  font-family: inherit;
}

.submit-problem-form input[type="text"]::placeholder,
.submit-problem-form textarea::placeholder {
  color: #94a3b8;
}

.submit-problem-form input[type="text"]:focus,
.submit-problem-form textarea:focus {
  background: #ffffff;
  border-color: #9bb9ea;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.08);
}

.submit-problem-form textarea {
  min-height: 190px;
  resize: vertical;
  line-height: 1.6;
}

.submit-problem-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}

.submit-btn {
  appearance: none;
  border: none;
  background: #14213d;
  color: #ffffff;
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 0.96rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 8px 18px rgba(20, 33, 61, 0.15);
}

.submit-btn:hover {
  background: #1d315a;
  transform: translateY(-1px);
}

.submit-btn:active {
  transform: translateY(0);
}

.back-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 18px;
  border-radius: 12px;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 600;
  color: #14213d;
  background: #eef3f9;
  border: 1px solid #d8e2ee;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: #e5edf7;
  color: #14213d;
}

@media (max-width: 768px) {
  .submit-problem-page {
    padding: 24px 14px;
  }

  .submit-problem-card {
    padding: 24px 18px;
    border-radius: 18px;
  }

  .submit-problem-title {
    font-size: 1.65rem;
  }

  .submit-problem-actions {
    flex-direction: column;
  }

  .submit-btn,
  .back-btn {
    width: 100%;
  }
}
</style>

