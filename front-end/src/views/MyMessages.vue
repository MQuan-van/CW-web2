<template>
  <div class="my-messages-page">
    <div class="my-messages-card">
      <div class="my-messages-header">
        <h1>My Messages</h1>
        <p class="my-messages-subtitle">
          Review the messages you sent to admin and check their replies.
        </p>
      </div>

      <div class="my-messages-actions">
        <router-link to="/problems" class="back-btn">
          Back to Problems
        </router-link>
      </div>

      <table class="ui celled table my-messages-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Message</th>
            <th>Status</th>
            <th>Reply</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="message in messages" :key="message._id">
            <td>{{ message.subject }}</td>
            <td>{{ message.content }}</td>
            <td>
              <span
                class="status-badge"
                :class="{
                  unread: message.status === 'Unread',
                  read: message.status === 'Read',
                  replied: message.status === 'Replied'
                }"
              >
                {{ message.status }}
              </span>
            </td>
            <td>{{ message.reply || 'Waiting for admin response' }}</td>
          </tr>

          <tr v-if="messages.length === 0">
            <td colspan="4" class="empty-state">
              No messages found.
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
  name: 'my-messages',
  data() {
    return {
      messages: []
    };
  },
  async created() {
    const currentUser = JSON.parse(localStorage.getItem('user') || 'null');

    if (!currentUser) {
      this.flash('Please login first.', 'error');
      this.$router.push('/login');
      return;
    }

    const messages = await api.getMyMessages(currentUser._id);
    this.messages = messages || [];
  }
};
</script>

<style scoped>
.my-messages-page {
  min-height: 100vh;
  padding: 36px 20px;
  background: linear-gradient(180deg, #f4f7fb 0%, #eef2f7 100%);
}

.my-messages-card {
  max-width: 1180px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e5ebf3;
  border-radius: 20px;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.08);
  padding: 30px;
}

.my-messages-header h1 {
  margin: 0 0 8px 0;
  font-size: 2rem;
  font-weight: 700;
  color: #14213d;
  letter-spacing: -0.02em;
}

.my-messages-subtitle {
  margin: 0;
  color: #64748b;
  font-size: 0.98rem;
  line-height: 1.6;
}

.my-messages-actions {
  margin: 20px 0 18px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  background: #14213d;
  color: #ffffff;
  text-decoration: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 6px 14px rgba(20, 33, 61, 0.12);
}

.back-btn:hover {
  background: #1f325c;
  color: #ffffff;
  transform: translateY(-1px);
}

.my-messages-table.ui.celled.table {
  width: 100%;
  margin: 0;
  background: #ffffff;
  border: 1px solid #e7edf5;
  border-radius: 16px;
  overflow: hidden;
  border-collapse: separate;
  border-spacing: 0;
}

.my-messages-table thead th {
  background: linear-gradient(180deg, #f9fbfd 0%, #f2f6fb 100%);
  color: #1f2a44;
  font-size: 0.95rem;
  font-weight: 700;
  padding: 16px 18px;
  border-bottom: 1px solid #dbe4ee !important;
  border-right: 1px solid #e8eef5 !important;
}

.my-messages-table thead th:last-child {
  border-right: none !important;
}

.my-messages-table tbody td {
  padding: 15px 18px;
  font-size: 0.95rem;
  color: #334155;
  border-right: 1px solid #edf2f7 !important;
  border-bottom: 1px solid #e8eef5 !important;
  vertical-align: top;
  line-height: 1.6;
}

.my-messages-table tbody td:last-child {
  border-right: none !important;
}

.my-messages-table tbody tr:last-child td {
  border-bottom: none !important;
}

.my-messages-table tbody tr:hover td {
  background: #f8fbff;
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

.empty-state {
  text-align: center;
  color: #64748b;
  padding: 26px !important;
}

@media (max-width: 900px) {
  .my-messages-page {
    padding: 20px 14px;
  }

  .my-messages-card {
    padding: 20px 16px;
  }

  .my-messages-table.ui.celled.table {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }
}
</style>