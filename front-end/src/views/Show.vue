<template>
  <div class="show-page">
    <div class="page-actions">
      <router-link to="/words" class="back-btn">Back to List</router-link>
    </div>

    <div class="show-card">
      <h1>Problem Details</h1>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Issue Code
        </div>
        <input type="text" readonly :value="word.Id" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Description
        </div>
        <input type="text" readonly :value="word.Description" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Solution
        </div>
        <input type="text" readonly :value="word.Solution" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Status
        </div>
        <input type="text" readonly :value="word.Status" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Submitted By
        </div>
        <input type="text" readonly :value="word.UserId" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          Submitter's Name
        </div>
        <input type="text" readonly :value="word.fullName" />
      </div>
    </div>
  </div>
</template>
  
<script>
  import { api } from '../helpers/helpers';
  export default {
    name: "show",
    data() {
      return {
        word: {},
      };
    },
    async mounted() {
      this.word = await api.getWord(this.$route.params.id);
    },
  };
  </script>
  