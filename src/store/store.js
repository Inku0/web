import {createStore} from "vuex";

export const store = createStore({
  state: {
    posts: [
      {
        id: 1,
        author: "Orange C.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/orange-cat.svg",
        },
        feeling: "confused",
        date: "1.09.2026",
        body: "Is everybody at class?",
        bodyPic: {},
        likes: 0,
      },
      {
        id: 2,
        author: "Ameri S.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/american-shorthair-cat.svg",
        },
        feeling: "happy",
        date: "3.09.2026",
        body: "Tired of studying? Join us at the UT run club with a DJ, so you can get a head start on partying.",
        bodyPic: {
          mime: "image/png",
          url: "/src/assets/images/DJ_running.png",
        },
        likes: 0,
      },
      {
        id: 3,
        author: "Sam R.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/general-cat.svg",
        },
        feeling: "excited",
        date: "2.09.2026",
        body: "Want some FREE EAPs? Click the link below, log in, and there you go :D https://www.FREEEAPNOSCAM.com",
        bodyPic: {},
        likes: 0,
      },
      {
        id: 4,
        author: "Maine C.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/maine-coon-cat.svg",
        },
        feeling: "blessed",
        date: "4.09.2026",
        body: "Schoolwork is getting hard. Did some retail therapy to pick me up :D",
        bodyPic: {
          mime: "image/webp",
          url: "/src/assets/images/balencies.webp",
        },
        likes: 0,
      },
      {
        id: 5,
        author: "Calico C.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/calico-cat.svg",
        },
        feeling: "business",
        date: "4.09.2026",
        body: "Want to make some quick and easy money? I'll buy your car (in any condition) from you every day, every time. Call me +372123456789",
        bodyPic: {
          mime: "image/avif",
          url: "/src/assets/images/auto.avif",
        },
        likes: 0,
      },
      {
        id: 6,
        author: "Siamese C.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/siamese-cat.svg",
        },
        feeling: "rich",
        date: "17.10.2026",
        body: "Recycling? NO! It's called liquidating assets.",
        bodyPic: {
          mime: "image/jpeg",
          url: "/src/assets/images/cans.jpeg",
        },
        likes: 0,
      },
      {
        id: 7,
        author: "Smarty C.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/smart-cat.svg",
        },
        feeling: "tired",
        date: "25.10.2026",
        body: "Forgot that the daylight saving ended today, could have slept for an hour more.",
        bodyPic: {},
        likes: 0,
      },
      {
        id: 8,
        author: "Yellow C.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/yellow-cat.svg",
        },
        feeling: "worried",
        date: "1.11.2026",
        body: "Happy Halloween! Make sure, that you check your candy, found this in mine :(",
        bodyPic: {
          mime: "image/avif",
          url: "/src/assets/images/candy.avif",
        },
        likes: 0,
      },
      {
        id: 9,
        author: "Sam R.",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/general-cat.svg",
        },
        feeling: "hopeful",
        date: "1.11.2026",
        body: "Any recommendations for a good barber in Tartu? ASAP",
        bodyPic: {},
        likes: 0,
      },
      {
        id: 10,
        author: "Definitely a Cat",
        profilePic: {
          mime: "image/svg+xml",
          url: "/src/assets/me.svg",
        },
        feeling: "good",
        date: "1.11.2026",
        body: "Today's mood",
        bodyPic: {
          mime: "image/webp",
          url: "/src/assets/images/cat.webp",
        },
        likes: 0,
      },
    ],
    loggedIn: false,
    username: "",
    email: "",
  },
  /*
  As of Vue 3.0, the getter's result is not cached as the computed property does.
  This is a known issue that requires Vue 3.1 to be released.
  https://vuex.vuejs.org/guide/getters.html
   */
  getters: {
    getLoggedIn: (state) => state.loggedIn,
    getUsername: (state) => state.username,
    getEmail: (state) => state.email,
    getPosts: (state) => state.posts,
  },
  mutations: {
    addPost(state) {
      // TODO implement adding posts
      throw new Error("Not implemented.");
    },
    likePost(state, post) {
      post.likes = (post.likes ?? 0) + 1;
    },
    setLoggedIn(state, payload) {
      state.loggedIn = payload;
    },
    setUsername(state, username) {
      state.username = username;
    },
    setEmail(state, email) {
      state.email = email;
    },
    resetLikes(state) {
      state.posts.forEach((post) => {
        post.likes = 0;
      });
    },
  },
  actions: {
    addPost(context, post) {
      context.commit("addPost", post);
    },
    likePost(context, post) {
      context.commit("likePost", post);
    },
    logIn(context) {
      context.commit("setLoggedIn", true);
    },
    logOut(context) {
      context.commit("setLoggedIn", false);
    },
    setUsername(context, username) {
      context.commit("setUsername", username);
    },
    clearUsername(context) {
      context.commit("setUsername", "");
    },
    setEmail(context, email) {
      context.commit("setEmail", email);
    },
    clearEmail(context) {
      context.commit("setEmail", "");
    },
    resetLikes(context) {
      context.commit("resetLikes");
    },
  },
  strict: true
});
