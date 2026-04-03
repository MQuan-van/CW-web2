
<template>
  <div class="words-page">
    <div class="words-card">
      <div class="words-header">
        <h2 class="ui header">List of Problems</h2>
        <p class="words-subtitle">Manage and review helpdesk problem records.</p>
      </div>

      <table class="ui celled table words-table">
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
          <tr v-for="word in words" :key="word._id">
            <td class="issue-code">{{ word.Id }}</td>
            <td class="description-cell">{{ word.Description }}</td>

            <td v-if="isAdmin">
              <span class="status-badge" :class="getStatusClass(word.Status)">
                {{ word.Status }}
              </span>
            </td>

            <td>
              <router-link :to="{ name: 'show', params: { id: word._id } }">
                Show
              </router-link>
            </td>

            <td v-if="isAdmin">
              <router-link :to="{ name: 'edit', params: { id: word._id } }">
                Edit
              </router-link>
            </td>

            <td v-if="isAdmin">
              <a href="#" @click.prevent="deleteWord(word._id)">Delete</a>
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
  name: 'words',
  data() {
    return {
      words: []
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
    const data = await api.getWords();
    if (data) {
      this.words = data;
    }
  },
  methods: {
    async deleteWord(id) {
      if (!this.isAdmin) return;

      const confirmed = window.confirm('Are you sure you want to delete this problem?');
      if (!confirmed) return;

      await api.deleteWord(id);
      this.words = this.words.filter(word => word._id !== id);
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
.words-page {
  width: 100%;
  padding: 24px 0;
  background: #f3f6fb;
}

.words-card {
  width: calc(100vw - 80px);
  max-width: none;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 24px;
  padding: 32px 32px 36px;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.12);
  border: 2px solid #d9e0e8;
}

.words-header {
  margin-bottom: 20px;
}

.words-header .ui.header {
  margin-bottom: 6px;
  font-size: 32px;
}

.words-subtitle {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
}

.words-table {
  width: 100%;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  border: 2px solid #cfd7e3;
  border-radius: 18px;
  background: #ffffff;
}

.words-table thead th {
  background: #f8fafc !important;
  color: #374151 !important;
  font-weight: 700;
  font-size: 14px;
}

.words-table tbody tr:hover {
  background: #fafcff;
}

.words-table td,
.words-table th {
  padding: 18px 16px !important;
  vertical-align: middle !important;
  border-right: 1px solid #d8dee8 !important;
  border-bottom: 1px solid #d8dee8 !important;
}

/* chỉnh độ rộng từng cột */
.words-table th:nth-child(1),
.words-table td:nth-child(1) {
  width: 24%;
}

.words-table th:nth-child(2),
.words-table td:nth-child(2) {
  width: 40%;
}

.words-table th:nth-child(3),
.words-table td:nth-child(3) {
  width: 8%;
  text-align: center;
}

.words-table th:nth-child(4),
.words-table td:nth-child(4),
.words-table th:nth-child(5),
.words-table td:nth-child(5),
.words-table th:nth-child(6),
.words-table td:nth-child(6) {
  width: 5%;
  text-align: center;
}

.issue-code {
  font-weight: 600;
  color: #111827;
  white-space: nowrap;
  font-size: 15px;
}

.description-cell {
  line-height: 1.6;
  color: #374151;
  word-break: break-word;
  font-size: 15px;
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
  font-size: 15px;
}

.status-badge.pending {
  background: #fff4db;
  color: #b7791f;
  font-size: 15px;
}

.status-badge.denied {
  background: #fdecec;
  color: #c0392b;
  font-size: 15px;
}

.words-table a {
  color: #2563eb;
  font-weight: 500;
  text-decoration: none;
}

.words-table a:hover {
  text-decoration: underline;
}
.words-table th:last-child,
.words-table td:last-child {
  border-right: none !important;
}

.words-table tbody tr:last-child td {
  border-bottom: none !important;
}

</style>