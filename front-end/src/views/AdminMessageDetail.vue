<template>
  <div class="admin-message-detail-page" v-if="message">
    <div class="admin-message-detail-card">
      <h1>Message Detail</h1>

      <div class="detail-block">
        <p><strong>Sender:</strong> {{ message.senderName }}</p>
        <p><strong>Email:</strong> {{ message.senderEmail }}</p>
        <p><strong>Subject:</strong> {{ message.subject }}</p>
        <p><strong>Content:</strong> {{ message.content }}</p>
        <p><strong>Status:</strong> {{ message.status }}</p>
      </div>

      <form class="ui form" @submit.prevent="sendReply">
        <div class="field">
          <label>Reply</label>
          <textarea v-model="reply" placeholder="Write your reply"></textarea>
        </div>

        <button class="ui primary button" type="submit">Send Reply</button>
        <router-link to="/admin/messages" class="ui button">
          Back to Messages  
        </router-link>
      </form>
    </div>
  </div>
</template>

<script>
import router from '@/router';
import { api } from '../helpers/helpers';

export default {
  name: 'admin-message-detail',
  data() {
    return {
      message: null,
      reply: ''
    };
  },
  async created() {
    const message = await api.getMessageById(this.$route.params.id);
    this.message = message;
    this.reply = message?.reply || '';
  },
  methods: {
    async sendReply() {
      const updated = await api.replyMessage({
        id: this.$route.params.id,
        reply: this.reply
      });

      if (updated) {
        this.flash('Reply sent successfully!', 'success');
        this.message = updated;
      }
    }
  }
};
</script>
<style scoped>
.admin-message-detail-page {
  min-height: 100vh;
  padding: 40px 20px;
  background: linear-gradient(180deg, #f4f7fb 0%, #eef2f7 100%);
}

.admin-message-detail-card {
  max-width: 900px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e5ebf3;
  border-radius: 22px;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
  padding: 34px 32px;
}

.admin-message-detail-card h1 {
  margin: 0 0 22px 0;
  font-size: 2rem;
  font-weight: 700;
  color: #14213d;
  letter-spacing: -0.02em;
}

.detail-block {
  margin-bottom: 26px;
  padding: 22px 24px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
}

.detail-block p {
  margin: 0 0 14px 0;
  font-size: 0.97rem;
  line-height: 1.7;
  color: #334155;
  word-break: break-word;
}

.detail-block p:last-child {
  margin-bottom: 0;
}

.detail-block strong {
  color: #14213d;
  font-weight: 700;
  margin-right: 6px;
}

.ui.form .field {
  margin-bottom: 22px;
}

.ui.form label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.96rem;
  font-weight: 600;
  color: #1e293b;
}

.ui.form textarea {
  width: 100%;
  min-height: 180px;
  padding: 14px 16px;
  font-size: 0.96rem;
  line-height: 1.6;
  color: #1e293b;
  background: #f8fafc;
  border: 1px solid #d9e3ee;
  border-radius: 12px;
  outline: none;
  resize: vertical;
  transition: all 0.2s ease;
  box-sizing: border-box;
  font-family: inherit;
}

.ui.form textarea::placeholder {
  color: #94a3b8;
}

.ui.form textarea:focus {
  background: #ffffff;
  border-color: #9bb9ea;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.08);
}

.ui.primary.button {
  appearance: none !important;
  border: none !important;
  background: #14213d !important;
  color: #ffffff !important;
  padding: 12px 24px !important;
  border-radius: 12px !important;
  font-size: 0.96rem !important;
  font-weight: 600 !important;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 8px 18px rgba(20, 33, 61, 0.15);
}

.ui.primary.button:hover {
  background: #1d315a !important;
  transform: translateY(-1px);
}

.ui.primary.button:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .admin-message-detail-page {
    padding: 24px 14px;
  }

  .admin-message-detail-card {
    padding: 24px 18px;
    border-radius: 18px;
  }

  .admin-message-detail-card h1 {
    font-size: 1.65rem;
  }

  .detail-block {
    padding: 18px 16px;
  }

  .ui.primary.button {
    width: 100% !important;
  }
}
</style>