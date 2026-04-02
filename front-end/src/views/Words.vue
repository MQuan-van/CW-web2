<template>
  <div>
    <h2 class="ui header">List of Problems</h2>

    <table class="ui celled table">
      <thead>
        <tr>
          <th>Issue Code</th>
          <th>Description</th>
          <!-- <th>Solution</th> -->
           <th v-if="isAdmin">Status</th>
          <th v-if="isAdmin">Details</th>
          <th v-else>Details</th>
          <th v-if="isAdmin">Edit</th>
          <th v-if="isAdmin">Delete</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="word in words" :key="word._id">
          <td>{{ word.Id }}</td>
          <td>{{ word.Description }}</td>
            <td v-if="isAdmin">{{ word.Status }}</td>
          <!-- <td>{{ word.Solution }}</td> -->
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
    }
  }
};
</script>