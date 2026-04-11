<template>
    <div class="user-manage-page">
        <div class="user-manage-card">
         <h1 class="ui header">User Management</h1>
                <p>This is the user management page. Only admins can see this.</p>  
        </div>

        <table class="ui celled table user-table">
            <thead>
                <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Problem <Code>Code</Code></th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="user in users" :key="user._id">
                    <td>{{ user.fullName }}</td>
                    <td>{{ user.email }}</td>
                    <!-- <td>{{ user.problemCode }}</td> -->
                </tr>
            </tbody>    
        </table>
    </div>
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