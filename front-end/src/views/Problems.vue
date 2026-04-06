
<template>
  <div class="problems-page">
    <div class="problems-card">
      <div class="problems-header">
        <h2 class="ui header">List of Problems</h2>
        <p class="problems-subtitle">Manage and review helpdesk problem records.</p>
      </div>

      <table class="ui celled table problems-table">
        <thead>
          <tr>
            <th>Issue Code</th>
            <th>Description</th>
            <th v-if="isAdmin">Status</th>
            <th>Details</th>
            <th v-if="isAdmin">Edit</th>
            <th v-if="isAdmin">Delete</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="problem in problems" :key="problem._id">
            <td class="issue-code">{{ problem.Id }}</td>
            <td class="description-cell">{{ problem.Description }}</td>

            <td v-if="isAdmin">
              <span class="status-badge" :class="getStatusClass(problem.Status)">
                {{ problem.Status }}
              </span>
            </td>

            <td>
              <router-link class="action-link show-link" :to="{ name: 'show', params: { id: problem._id } }">
                Show
              </router-link>
            </td>

            <td v-if="isAdmin">
              <router-link class="action-link edit-link" :to="{ name: 'edit', params: { id: problem._id } }">
                Edit
              </router-link>
            </td>

            <td v-if="isAdmin">
              <a href="#" class="action-link delete-link" @click.prevent="deleteProblem(problem._id)">Delete</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'problems',
  data() {
    return {
      problems: []
    };
  },
  computed: {
    currentUser() {
      return JSON.parse(localStorage.getItem('user') || 'null');
    },
    isAdmin() {
      return this.currentUser && this.currentUser.role === 'admin';
    }
  },
  async mounted() {
    const data = await api.getProblems();
    if (data) {
      this.problems = data;
    }
  },
  methods: {
    async deleteProblem(id) {
      if (!this.isAdmin) return;

      const confirmed = window.confirm('Are you sure you want to delete this problem?');
      if (!confirmed) return;

      await api.deleteProblem(id);
      this.problems = this.problems.filter(problem => problem._id !== id);
      this.flash('Problem deleted successfully!', 'success');
    },
    getStatusClass(status) {
      if (!status) return 'pending';

      const normalized = status.toLowerCase();

      if (normalized === 'accept') return 'accept';
      if (normalized === 'denied') return 'denied';
      return 'pending';
    }
  }
};
</script>

<style scoped>
.problems-page {
  width: 100%;
  padding: 24px 0;
  background: #f3f6fb;
}

.problems-card {
  width: calc(100vw - 80px);
  max-width: none;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 24px;
  padding: 32px 32px 36px;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.12);
  border: 2px solid #d9e0e8;
}

.problems-header {
  margin-bottom: 20px;
}

.problems-header .ui.header {
  margin-bottom: 6px;
  font-size: 35px;
}

.problems-subtitle {
  margin: 0;
  color: #26282e;
  font-size: 15px;
}

.problems-table {
  width: 100%;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  border: 2px solid #cfd7e3;
  border-radius: 18px;
  background: #ffffff;
}

.problems-table thead th {
  background: #f8fafc !important;
  color: #374151 !important;
  font-weight: 700;
  font-size: 25px;
}

.problems-table tbody tr:hover {
  background: #fafcff;
}

.problems-table td,
.problems-table th {
  padding: 18px 16px !important;
  vertical-align: middle !important;
  border-right: 1px solid #d8dee8 !important;
  border-bottom: 1px solid #d8dee8 !important;
}

/* chỉnh độ rộng từng cột */
.problems-table th:nth-child(1),
.problems-table td:nth-child(1) {
  width: 22%;
}

.problems-table th:nth-child(2),
.problems-table td:nth-child(2) {
  width: 38%;
}

.problems-table th:nth-child(3),
.problems-table td:nth-child(3) {
  width: 12%;
  text-align: center;
}

.problems-table th:nth-child(4),
.problems-table td:nth-child(4) {
  width: 10%;
  text-align: center;
}

.problems-table th:nth-child(5),
.problems-table td:nth-child(5) {
  width: 9%;
  text-align: center;
}

.problems-table th:nth-child(6),
.problems-table td:nth-child(6) {
  width: 9%;
  text-align: center;
}

.issue-code {
  font-weight: 600;
  color: #111827;
  white-space: nowrap;
  font-size: 16px;
}

.description-cell {
  line-height: 1.6;
  color: #374151;
  word-break: break-word;
  font-size: 18px;
}

.status-badge {
  display: inline-block;
  min-width: 70px;
  text-align: center;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  text-transform: capitalize;
}

.status-badge.accept {
  background: #e8f8ee;
  color: #1f8b4c;
  font-size: 17px;
}

.status-badge.pending {
  background: #fff4db;
  color: #b7791f;
  font-size: 17px;
}

.status-badge.denied {
  background: #fdecec;
  color: #c0392b;
  font-size: 17px;
}

.action-link {
  font-size: 18px;
  font-weight: 600;
  width: 40px;
}

.problems-table a {
  color: #2563eb;
  font-weight: 500;
  text-decoration: none;
}

.problems-table a:hover {
  text-decoration: underline;
}
.problems-table th:last-child,
.problems-table td:last-child {
  border-right: none !important;
}

.problems-table tbody tr:last-child td {
  border-bottom: none !important;
}

</style>