<script setup>
import PostItem from "./PostItem.vue";
import { onMounted, ref } from "vue";
import router from "@/router/index.js";

const posts = ref([]);

onMounted(() => {
  fetch("http://localhost:3000/api/posts/", {
    credentials: "include",
  })
    .then((response) => response.json())
    .then((data) => (posts.value = data))
    .catch((err) => console.error(err.message));
});

const handleLike = async (post) => {
  try {
    const response = await fetch(`http://localhost:3000/api/posts/${post.id}/like`, {
      credentials: "include",
      method: "POST",
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "failed to like");
    }

    post.likes = data.likes;
  } catch (error) {
    console.error(error);
  }
};
</script>
<template>
  <div class="posts">
    <div v-for="post in posts" :key="post.id" class="post-wrapper">
      <PostItem
        :key="post.id"
        :userId="post.user_id"
        :feeling="post.feeling"
        :date="post.date.split('T')[0]"
        :body-pic="post.body_pic"
        :likes="post.likes"
        @select="
          () => {
            console.log('clicked', post);
            router.push(`/post/${post.id}`);
          }
        "
        @like="handleLike(post)"
      >
        <template #post-body>
          {{ post.body }}
        </template>
      </PostItem>
    </div>

    <p v-if="!posts.length">No posts available.</p>
  </div>
</template>

<style scoped>
.posts {
  flex: 6;
  background-color: #c9d8fb;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 15px;
}

.post-wrapper {
  cursor: pointer;
}
</style>
