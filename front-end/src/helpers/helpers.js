// import axios from "axios";
// import Vue from 'vue';
// import VueFlashMessage from 'vue-flash-message';
// import 'vue-flash-message/dist/vue-flash-message.min.css';

// Vue.use(VueFlashMessage, {
//     messageOptions: {
//         timeout: 3000,
//         pauseOnInteract: true
//     }
// });

// const vm = new Vue();
// const baseURL = 'http://localhost:3000/words/';
// const authURL = 'http://localhost:3000/';

// const handleError = fn =>(...params) => 
//     fn(...params).catch(error => {
//     vm.flash(`${error.response.status}:${error.response.statusText}`,'error');
//     });

// export const api = {
//     getWord: handleError(async id=> {
//         const res = await axios.get(baseURL + id);
//         return res.data;
//     }),
//     getWords: handleError(async () => {
//         const res = await axios.get(baseURL);
//         return res.data;
//     }),
//     deleteWord: handleError(async id => {
//         await axios.delete(baseURL + id);
//     }),
//     createWord: handleError(async payload => {
//         const res = await axios.post(baseURL, payload);
//         return res.data;
//     }),
//     updateWord: handleError(async payload => {
//         const res = await axios.put(baseURL + payload._id, payload);
//         return res.data;
//     }),
//     register: handleError(async payload => {
//         const res = await axios.post(authURL + 'register', payload);
//         return res.data;
//     }),

//     login: handleError(async payload => {
//         const res = await axios.post(authURL + 'login', payload);
//         return res.data;
//     })
// };
import axios from "axios";
import Vue from 'vue';
import VueFlashMessage from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';

Vue.use(VueFlashMessage, {
  messageOptions: {
    timeout: 3000,
    pauseOnInteract: true
  }
});

const vm = new Vue();
const baseURL = 'http://localhost:3000/words/';
const authURL = 'http://localhost:3000/';

const handleError = fn => async (...params) => {
  try {
    return await fn(...params);
  } catch (error) {
    const status = error.response?.status || 500;
    const message = error.response?.data?.message || error.message || 'Unknown error';
    vm.flash(`${status}: ${message}`, 'error');
    return null;
  }
};

export const api = {
  getWord: handleError(async id => {
    const res = await axios.get(baseURL + id);
    return res.data;
  }),
  getUser: handleError(async id => {
    const res = await axios.get(authURL + 'user/' + id);
    return res.data;
  }),
  getWords: handleError(async () => {
    const res = await axios.get(baseURL);
    return res.data;
  }),

  deleteWord: handleError(async id => {
    await axios.delete(baseURL + id);
  }),

  createWord: handleError(async payload => {
    const res = await axios.post(baseURL, payload);
    return res.data;
  }),

  updateWord: handleError(async payload => {
    const res = await axios.put(baseURL + payload._id, payload);
    return res.data;
  }),

  register: handleError(async payload => {
    const res = await axios.post(authURL + 'register', payload);
    return res.data;
  }),

  login: handleError(async payload => {
    const res = await axios.post(authURL + 'login', payload);
    return res.data;
  }),
  submitProblem: handleError(async payload => {
    const res = await fetch('http://localhost:3000/api/submitted-problems', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      }).then(res => res.json());
    return res;
  }),
};