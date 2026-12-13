<script setup>
import thumbsUp from "@/assets/thumbs-up.png";
import { onMounted, ref } from "vue";

const props = defineProps({
  userId: {
    type: String,
    required: true,
  },
  feeling: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  bodyPic: {
    type: String,
    required: false,
  },
  likes: {
    type: Number,
    default: 0,
  },
});
const emit = defineEmits(["like", "select"]);

const userInfo = ref({
  email: "",
  profilePic: "",
});

onMounted(async () => {
  try {
    const response = await fetch(
      `http://localhost:3000/api/users/${encodeURIComponent(props.userId)}`,
      {
        credentials: "include",
      },
    );
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error);
    }

    userInfo.value = {
      email: data.email,
      profilePic: data.profile_pic,
    };
  } catch (error) {
    console.error("failed to load post author's info: ", error);
  }
});

const profilePicAltText = (user) => {
  return user + "'s profile picture";
};

const imageSrc = (src) => {
  if (!src) return "";
  try {
    return new URL(src, import.meta.url).href;
  } catch {
    return src;
  }
};
</script>

<template>
  <article
    class="post"
    @click="
      () => {
        console.log('article clicked in PostItem');
        emit('select');
      }
    "
  >
    <div class="post-header">
      <div>
        <img
          class="user-pfp"
          v-bind:alt="profilePicAltText(userInfo.email)"
          v-bind:src="imageSrc(userInfo.profilePic)"
        />
        <h3>{{ userInfo.email }} is feeling {{ feeling }}</h3>
      </div>
      <p>{{ date }}</p>
    </div>
    <hr />
    <div class="post-body">
      <p>
        <slot name="post-body"></slot>
      </p>
      <img v-if="bodyPic" class="post-pic" v-bind:src="imageSrc(bodyPic)" alt="Posted image" />
    </div>
    <div class="post-footer">
      <button @click.stop="$emit('like')" class="like-btn">
        <img v-bind:src="thumbsUp" alt="Like" class="thumbs-icon" />
      </button>
      <span class="like-count">{{ likes }} likes</span>
    </div>
  </article>
</template>

<style scoped>
.post {
  width: 100%;
  background-color: white;
  font-family: "Courier New", Courier, monospace;
  max-width: 100%;
  padding: 1vw;
  border-radius: 10px;
  height: fit-content;
  overflow: hidden;
  box-sizing: border-box;
}

.post-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  div {
    display: flex;
    align-items: center;
    gap: 1vw;
  }
}

.user-pfp {
  height: 5vh;
}

.post-pic {
  display: block;
  max-width: 100%;
  max-height: 500px;
  width: auto;
  border-radius: 10px;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  padding-top: 8px;
}

.like-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4;
  display: flex;
  align-items: center;
}

.thumbs-icon {
  width: 24px;
  height: auto;
}

.like-count {
  font-size: 14px;
}
</style>
