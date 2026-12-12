<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const post = ref(null);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await fetch(
      `http://localhost:3000/api/posts/${route.params.id}`,
      {
        credentials: "include",
      }
    );
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Failed to load post");
    }
    post.value = data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section class="post-detail">
    <button type="button" class="back-button" @click="router.push('/')">
    </button>

    <p v-if="loading">Loading...</p>
    <p v-else-if="error">{{ error }}</p>

    <article v-else-if="post" class="post-card">
      <div class="post-meta">
        <span>User #{{ post.user_id }}</span>
        <span v-if="post.feeling">Feeling: {{ post.feeling }}</span>
        <span v-if="post.date">{{ post.date.split("T")[0] }}</span>
      </div>

      <img
        v-if="post.body_pic"
        :src="post.body_pic"
        alt="Post image"
        class="post-img"
      />

      <p class="post-body">{{ post.body }}</p>

      <p class="post-likes">Likes: {{ post.likes }}</p>
    </article>

  </section>
</template>

<style scoped>
.post-detail {
  max-width: 700px;
  margin: 20px auto;
  padding: 20px;
}

.post-img {
  max-width: 100%;
  border-radius: 8px;
  margin: 12px 0;
}

.post-body {
  white-space: pre-line;
  margin: 12px 0;
}
</style>