<template>
  <div class="contact-admin-page">
    <div class="contact-admin-card">
      <h1>Contact Admin</h1>
      <p class="contact-admin-subtitle">
        Send a message to the administrator for support or further assistance.
      </p>

      <form class="ui form contact-admin-form" @submit.prevent="sendMessage">
        <div class="field">
          <label>Subject</label>
          <input
            type="text"
            v-model="message.subject"
            placeholder="Enter subject"
          />
        </div>

        <div class="field">
          <label>Message</label>
          <textarea
            v-model="message.content"
            placeholder="Write your message"
          ></textarea>
        </div>

        <div class="contact-admin-actions">
          <button class="send-btn" type="submit">Send Message</button>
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
  name: 'contact-admin',
  data() {
    return {
      message: {
        subject: '',
        content: ''
      }
    };
  },
  methods: {
    async sendMessage() {
      try {
        const currentUser = JSON.parse(localStorage.getItem('user') || 'null');

        if (!currentUser) {
          this.flash('Please login first.', 'error');
          return;
        }

        await api.createMessage({
          senderId: currentUser._id,
          senderName: currentUser.fullName,
          senderEmail: currentUser.email,
          subject: this.message.subject,
          content: this.message.content
        });

        this.flash('Message sent successfully!', 'success');
        this.message.subject = '';
        this.message.content = '';
      } catch (error) {
        this.flash('Failed to send message.', 'error');
      }
    }
  }
};
</script>
<style scoped>
.contact-admin-page {
  min-height: 100vh;
  padding: 40px 20px;
  background: linear-gradient(180deg, #f4f7fb 0%, #eef2f7 100%);
}

.contact-admin-card {
  max-width: 900px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e4ebf3;
  border-radius: 22px;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
  padding: 34px 32px;
}

.contact-admin-card h1 {
  margin: 0 0 10px 0;
  font-size: 2rem;
  font-weight: 700;
  color: #14213d;
  letter-spacing: -0.02em;
}

.contact-admin-subtitle {
  margin: 0 0 28px 0;
  font-size: 0.98rem;
  line-height: 1.6;
  color: #64748b;
}

.contact-admin-form .field {
  margin-bottom: 22px;
}

.contact-admin-form label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.96rem;
  font-weight: 600;
  color: #1e293b;
}

.contact-admin-form input[type="text"],
.contact-admin-form textarea {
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

.contact-admin-form input[type="text"]::placeholder,
.contact-admin-form textarea::placeholder {
  color: #94a3b8;
}

.contact-admin-form input[type="text"]:focus,
.contact-admin-form textarea:focus {
  background: #ffffff;
  border-color: #9bb9ea;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.08);
}

.contact-admin-form textarea {
  min-height: 190px;
  resize: vertical;
  line-height: 1.6;
}

.contact-admin-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}

.send-btn {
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

.send-btn:hover {
  background: #1d315a;
  transform: translateY(-1px);
}

.send-btn:active {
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
  .contact-admin-page {
    padding: 24px 14px;
  }

  .contact-admin-card {
    padding: 24px 18px;
    border-radius: 18px;
  }

  .contact-admin-card h1 {
    font-size: 1.65rem;
  }

  .contact-admin-actions {
    flex-direction: column;
  }

  .send-btn,
  .back-btn {
    width: 100%;
  }
}
</style>