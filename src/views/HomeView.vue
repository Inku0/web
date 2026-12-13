<script setup>
import ThePosts from "../components/ThePosts.vue";
import LeftAside from "@/components/LeftAside.vue";
import RightAside from "@/components/RightAside.vue";

const resetAllLikes = async () => {
  try {
    const response = await fetch("http://localhost:3000/api/posts/likes", {
      method: "PATCH",
      credentials: "include",
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error);
    }

    window.location.reload();
  } catch (error) {
    console.error(error);
  }
};

const deleteAllPosts = async () => {
  if (!confirm("Are you sure you want to delete every post?")) {
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/api/posts", {
      method: "DELETE",
      credentials: "include",
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error);
    }

    window.location.reload(); // posts are updated onMounted, so we need to reload
  } catch (error) {
    console.error(error);
  }
};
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
      <button @click="deleteAllPosts" class="bottom-bar-btn">Delete all posts</button>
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
  background-color: #a4b9e9;
  color: #111111;
  font-size: 16px;
  font-family: "Courier New", Courier, monospace;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.bottom-bar-btn:hover {
  background-color: #c9d8fb;
}
</style>
