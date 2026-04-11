<template>
    <div class="user-manage-page">
        <div class="user-manage-card">
            <h1 class="ui header">User Management</h1>
            <p>This is the user management page. Only admins can see this.</p>  
            <br>
            <div class="page-actions">
                <router-link to="/problems" class="back-btn">Back to List</router-link>
            </div>  
        </div>

        <table class="ui celled table user-table">
            <thead>
                <tr>
                    <th>User ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Problem <Code>Code</Code></th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="user in users" :key="user._id">
                    <td>{{ user._id }}</td>
                    <td>{{ user.fullName }}</td>
                    <td>{{ user.email }}</td>
                    <!-- <td>{{ user.problemCode }}</td> -->
                     <td>{{ user.problemCodes && user.problemCodes.length ? user.problemCodes.join(', ') : 'No problems assigned' }}</td>
                </tr>
            </tbody>    
        </table>
    </div>
    <!-- <div class="page-actions">
      <router-link to="/problems" class="back-btn">Back to List</router-link>
    </div> -->
</template>

<script>
import { api } from '../helpers/helpers';
export default {
    name: 'user-manage',
    data() {
        return {
            users: []
        };
    },
    created() {
        this.fetchUsers();
    },
    methods: {
        async fetchUsers() {
            try {
                const users = await api.getUsers();
                this.users = users || [];
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        }
    }
};
</script>
<style scoped>
.user-manage-page {
  min-height: 100vh;
  padding: 32px;
  background: linear-gradient(180deg, #d9e3fd 0%, #eef2f7 100%);
}

.user-manage-card {
  max-width: 1180px;
  margin: 0 auto 24px auto;
  padding: 28px 30px;
  background: #b9cffa;
  border: 1px solid #3f5062;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
}

.user-manage-card .ui.header {
  margin: 0 0 8px 0;
  font-size: 2rem;
  font-weight: 700;
  color: #14213d;
  letter-spacing: -0.02em;
}

.user-manage-card p {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.6;
  color: #5b6475;
}

.user-table.ui.celled.table {
  max-width: 1180px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #3f5062;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
  border-collapse: separate;
  border-spacing: 0;
}

.user-table thead th {
  background: linear-gradient(180deg, #f9fbfd 0%, #f2f6fb 100%);
  color: #1f2a44;
  font-size: 1.25rem;
  font-weight: 700;
  padding: 16px 18px;
  border-bottom: 1.5px solid #3f5062 !important;
  border-right: 1.5px solid #3f5062 !important;
  white-space: nowrap;
}

.user-table thead th:last-child {
  border-right: none !important;
}

.user-table tbody td {
  padding: 15px 18px;
  font-size: 1rem;
  color: #334155;
  border-top: none !important;
  border-right: 1.5px solid #3f5062 !important;
  border-bottom: 1.5px solid #3f5062 !important;
  vertical-align: middle;
  background: #ffffff;
}

.user-table tbody td:last-child {
  border-right: none !important;
}

.user-table tbody tr:last-child td {
  border-bottom: none !important;
}

.user-table tbody tr {
  transition: background 0.2s ease, transform 0.2s ease;
}

.user-table tbody tr:hover td {
  background: #f8fbff;
}

.user-table th:first-child,
.user-table td:first-child {
  width: 140px;
  max-width: 140px;
}

.user-table td:first-child {
  font-size: 0.82rem;
  color: #64748b;
  word-break: break-all;
}

.user-table th:nth-child(2),
.user-table td:nth-child(2) {
  width: 240px;
}

.user-table th:nth-child(3),
.user-table td:nth-child(3) {
  width: 280px;
}

.user-table th:nth-child(4),
.user-table td:nth-child(4) {
  width: auto;
}

@media (max-width: 900px) {
  .user-manage-page {
    padding: 20px;
  }

  .user-manage-card {
    padding: 22px 20px;
  }

  .user-table.ui.celled.table {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }
}
.user-manage-actions {
  margin-top: 18px;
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

.back-btn:active {
  transform: translateY(0);
}
</style>