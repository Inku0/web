<script setup>
import { ref } from "vue";
import router from "@/router/index.js";

const feeling = ref("");
const body = ref("");
const errorMessage = ref("");

const handleAddPost = async () => {
  errorMessage.value = "";

  try {
    const response = await fetch("http://localhost:3000/api/posts", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        feeling: feeling.value.toString().toLowerCase(),
        body: body.value,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error);
    }

    await router.push("/");
  } catch (error) {
    errorMessage.value = error.message;
  }
};
</script>

<template>
  <form @submit.prevent="handleAddPost" action="index.html">
    <div class="container">
      <div class="inputField">
        <label for="feeling"><b>You're feeling: </b></label>
        <input
          required
          type="text"
          id="feeling"
          v-model="feeling"
          placeholder="good!"
          name="feeling"
        />
      </div>

      <div class="inputField">
        <label for="body"><b>Post body</b></label>
        <input
          required
          type="text"
          id="body"
          v-model="body"
          placeholder="Bla bla bla..."
          name="body"
        />
      </div>

      <!-- i honestly can't be bothered to implement actually saving images and stuff -->
      <!--      <div class="inputField">-->
      <!--        <label for="File"><b>Select an image to include</b></label>-->
      <!--        <input type="file" id="File" name="File" />-->
      <!--      </div>-->

      <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
      <button type="submit">Create post</button>
    </div>
  </form>
</template>

<style scoped>
/* AddPost Input field styling */
.inputField {
  display: flex;
  width: 95%;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.inputField label + input {
  width: 180px;
}
/* AddPost Page and Login page styling */
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-sizing: border-box;
  margin-top: 20px;
  margin-left: auto;
  margin-right: auto;
  background-color: #a4b9e9;
  gap: 10px;
  border-radius: 30px;
  padding: 20px 10px;
  width: 100%;
  max-width: 40vw;
}

.container > a {
  color: #a4b9e9;
  text-decoration: none;
  margin: 0;
}

.container > p {
  margin: 0;
}

.container h1 {
  font-weight: bolder;
  font-size: medium;
  margin: 0;
}

.container > button {
  background-color: rgb(35, 35, 104);
  color: white;
}

.container h1 ~ input {
  width: 50%;
}
</style>
