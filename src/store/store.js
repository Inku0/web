import { createStore } from "vuex";

export const store = createStore({
  state: {
    loggedIn: false,
    email: "",
  },
  /*
  As of Vue 3.0, the getter's result is not cached as the computed property does.
  This is a known issue that requires Vue 3.1 to be released.
  https://vuex.vuejs.org/guide/getters.html
   */
  getters: {
    getLoggedIn: (state) => state.loggedIn,
    getEmail: (state) => state.email,
  },
  mutations: {
    setLoggedIn(state, payload) {
      state.loggedIn = payload;
    },
    setEmail(state, email) {
      state.email = email;
    },
  },
  actions: {
    logIn(context) {
      context.commit("setLoggedIn", true);
    },
    logOut(context) {
      context.commit("setLoggedIn", false);
    },
    setEmail(context, email) {
      context.commit("setEmail", email);
    },
    clearEmail(context) {
      context.commit("setEmail", "");
    },
  },
  strict: true,
});
