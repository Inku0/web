<script setup>
import { useStore } from "vuex";
import ThePosts from "../components/ThePosts.vue";
import LeftAside from "@/components/LeftAside.vue";
import RightAside from "@/components/RightAside.vue";

const store = useStore();

const resetAllLikes = () => {
  store.dispatch("resetLikes");
}
</script>

<template>
  <div>
    <main class="container">
      <LeftAside />
      <ThePosts />
      <RightAside />
    </main>

    <div class="bottom-bar">
      <RouterLink class="bottom-bar-btn" to="/add">Add post</RouterLink>
      <button class="bottom-bar-btn">Delete all posts</button>
      <button @click="resetAllLikes" class="bottom-bar-btn">Reset likes</button>
    </div>
  </div>
</template>

<style scoped>
.bottom-bar {
  display: flex;
  justify-content: center;
  gap: 10vw;
  margin-top: 15px;
  margin-bottom: 15px;
}

.bottom-bar-btn {
  padding: 8px 18px;
  cursor: pointer;
  border-radius: 6px;
  border: none;
  background-color: #8fb3d9;
  color: #111;
  font-size: 16px;
  text-decoration: none;
}
</style>
