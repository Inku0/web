import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AddPostView from "@/views/AddPostView.vue";
import ContactView from "@/views/ContactView.vue";
import LogIn from "@/views/LogIn.vue";
import SignUp from "@/views/SignUp.vue";
import PostView from "@/views/PostView.vue";
import { store } from "@/store/store.js";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
      meta: { requireAuth: true },
    },
    {
      path: "/login",
      name: "login",
      component: LogIn,
    },
    {
      path: "/signup",
      name: "signup",
      component: SignUp,
    },
    {
      path: "/add",
      name: "add",
      component: AddPostView,
      meta: { requireAuth: true },
    },
    {
      path: "/contact",
      name: "contact",
      component: ContactView,
    },
    {
      path: "/post/:id",
      name: "post",
      component: PostView,
      meta: { requireAuth: true },
    },
    // TODO when to use lazy-loading?
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AccountView.vue'),
    // },
  ],
});

router.beforeEach(async (to) => {
  if (!to.matched.some((route) => route.meta.requireAuth)) {
    return true;
  }

  try {
    const response = await fetch("http://localhost:3000/auth/verify", {
      credentials: "include",
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error);
    }

    await store.dispatch("logIn");
    await store.dispatch("setEmail", data.email);
    return true;
  } catch {
    await store.dispatch("logOut");
    await store.dispatch("clearEmail");
    return { name: "login", query: { redirect: to.fullPath } };
  }
});

export default router;
