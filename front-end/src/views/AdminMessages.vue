<template>
  <div class="admin-messages-page">
    <div class="admin-messages-card">
      <h1>Admin Messages</h1>
      <p class="admin-messages-subtitle">
        View and manage messages sent by users.
      </p>

      <table class="ui celled table admin-messages-table">
        <thead>
          <tr>
            <th>Sender</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Reply</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="message in messages" :key="message._id">
            <td>{{ message.senderName }}</td>
            <td>{{ message.senderEmail }}</td>
            <td>{{ message.subject }}</td>
            <td>{{ message.status }}</td>
            <td>
              <router-link :to="`/admin/messages/${message._id}`">
                Reply
              </router-link>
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
  name: 'admin-messages',
  data() {
    return {
      messages: []
    };
  },
  async created() {
    const messages = await api.getMessages();
    this.messages = messages || [];
  }
};
</script>
<style scoped>
.admin-messages-page {
  min-height: 100vh;
  padding: 36px 20px;
  background: linear-gradient(180deg, #f4f7fb 0%, #eef2f7 100%);
}

.admin-messages-card {
  max-width: 1180px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e5ebf3;
  border-radius: 20px;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.08);
  padding: 30px;
}

.admin-messages-card h1 {
  margin: 0 0 8px 0;
  font-size: 2rem;
  font-weight: 700;
  color: #14213d;
  letter-spacing: -0.02em;
}

.admin-messages-subtitle {
  margin: 0 0 24px 0;
  color: #64748b;
  font-size: 0.98rem;
  line-height: 1.6;
}

.admin-messages-table.ui.celled.table {
  width: 100%;
  margin: 0;
  background: #ffffff;
  border: 1px solid #e7edf5;
  border-radius: 16px;
  overflow: hidden;
  border-collapse: separate;
  border-spacing: 0;
}

.admin-messages-table thead th {
  background: linear-gradient(180deg, #f9fbfd 0%, #f2f6fb 100%);
  color: #1f2a44;
  font-size: 0.95rem;
  font-weight: 700;
  padding: 16px 18px;
  border-bottom: 1px solid #dbe4ee !important;
  border-right: 1px solid #e8eef5 !important;
  white-space: nowrap;
}

.admin-messages-table thead th:last-child {
  border-right: none !important;
}

.admin-messages-table tbody td {
  padding: 15px 18px;
  font-size: 0.95rem;
  color: #334155;
  border-right: 1px solid #edf2f7 !important;
  border-bottom: 1px solid #e8eef5 !important;
  vertical-align: middle;
  line-height: 1.6;
  background: #ffffff;
}

.admin-messages-table tbody td:last-child {
  border-right: none !important;
}

.admin-messages-table tbody tr:last-child td {
  border-bottom: none !important;
}

.admin-messages-table tbody tr:hover td {
  background: #f8fbff;
}

.admin-messages-table th:nth-child(1),
.admin-messages-table td:nth-child(1) {
  width: 220px;
}

.admin-messages-table th:nth-child(2),
.admin-messages-table td:nth-child(2) {
  width: 260px;
}

.admin-messages-table th:nth-child(3),
.admin-messages-table td:nth-child(3) {
  width: 260px;
}

.admin-messages-table th:nth-child(4),
.admin-messages-table td:nth-child(4) {
  width: 130px;
}

.admin-messages-table th:nth-child(5),
.admin-messages-table td:nth-child(5) {
  width: 130px;
  text-align: center;
}

.admin-messages-table td:nth-child(2) {
  color: #475569;
  word-break: break-word;
}

.admin-messages-table td:nth-child(3) {
  font-weight: 500;
  color: #1e293b;
}

.reply-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 88px;
  padding: 8px 14px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  color: #14213d;
  background: #eef3f9;
  border: 1px solid #d8e2ee;
  transition: all 0.2s ease;
}

.reply-link:hover {
  background: #e4edf8;
  color: #14213d;
  transform: translateY(-1px);
}

.status-badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
}

.status-badge.unread {
  background: #f1f5f9;
  color: #475569;
}

.status-badge.read {
  background: #e0f2fe;
  color: #0369a1;
}

.status-badge.replied {
  background: #dcfce7;
  color: #15803d;
}

@media (max-width: 900px) {
  .admin-messages-page {
    padding: 20px 14px;
  }

  .admin-messages-card {
    padding: 20px 16px;
  }

  .admin-messages-table.ui.celled.table {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }
}
</style>