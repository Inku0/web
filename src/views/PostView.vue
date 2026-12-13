<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const postId = route.params.id;
const body = ref("");
const feeling = ref("");
const bodyPic = ref(null);
const loading = ref(true);

onMounted(async () => {
  try {
    const res = await fetch(`http://localhost:3000/api/posts/${postId}`, {
      credentials: "include",
    });
    const post = await res.json();
    body.value = post.body ?? "";
    feeling.value = post.feeling ?? "";
    bodyPic.value = post.body_pic ?? null;
  } catch (err) {
    console.error("failed to load post:", err);
  } finally {
    loading.value = false;
  }
});

async function handleUpdate() {
  try {
    const res = await fetch(`http://localhost:3000/api/posts/${postId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        body: body.value,
        feeling: feeling.value,
      }),
    });
    if (res.status === 403) {
      alert("not authorized to edit post");
      return;}
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    router.push("/");
  } catch (err) {
    console.error("updating post failed:", err);
  }
}

async function handleDelete() {
  try {
    const res = await fetch(`http://localhost:3000/api/posts/${postId}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.status === 403) {
      alert("not authorized to delete post");
      return;}
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    router.push("/");
  } catch (err) {
    console.error("failed to delete post:", err);
  }
}
</script>

<template>
  <div class="container">
    <h2>A Post</h2>
    <p v-if="loading">Loading...</p>
    <template v-else>
      <img v-if="bodyPic" :src="bodyPic" alt="Post image" class="post-image" />

      <div class="field-row">
        <label for="post-feeling">Feeling</label>
        <textarea id="post-feeling"
          v-model="feeling"
          placeholder="You're feeling"
        />
      </div>
      <div class="field-row">
        <label for="post-body">Body</label>
        <textarea id="post-body"
          v-model="body"
          placeholder="The body text"
        />
      </div>
      <div class="actions">
        <button type="button" class="btn" @click="handleUpdate">Update</button>
        <button type="button" class="btn" @click="handleDelete">Delete</button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 420px;
  padding: 20px 18px;
  border-radius: 10px;
  background-color: #b3c5ee;
  box-sizing: border-box;
  margin-bottom: 20px;
}

.container h2 {
  margin: 0;
  font-size: medium;
}

.post-image {
  max-width: 100%;
  max-height: 240px;
  object-fit: cover;
  border-radius: 8px;
}

.field-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  width: 100%;
}

.field-row textarea {
  flex: 1;
  min-height: 30px;
  padding: 6px 6px;
  border: none;
  border-radius: 8px;
  background-color: white;
  font-family: 'Courier New', Courier, monospace;
  box-sizing: border-box;
  field-sizing: content;
}

.actions {
  display: flex;
  gap: 14px;
}

.btn {
  padding: 8px 22px;
  border: none;
  border-radius: 8px;
  background-color: rgb(143, 179, 232);
  color: rgb(17, 17, 17);
  cursor: pointer;
  transition: background-color 0.2s ease;
  font-family: 'Courier New', Courier, monospace;
}

.btn:hover {
  background-color:#c9d8fb ;
  
}
</style>