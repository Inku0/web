<script setup>
import LeftAside from "@/components/LeftAside.vue";
import RightAside from "@/components/RightAside.vue";
</script>

<template>
  <div>
    <main class="container">
      <LeftAside />
      <div class="content">
        <ul class="contact-list">
          <li>Name: A Cat Company</li>
          <li>E-mail: a_cat_company@cats.org</li>
          <li>Phone nr: +372234567</li>
          <li>Bank Account nr: XZ12 5678 9012 3456</li>
        </ul>
      </div>
      <RightAside />
    </main>
  </div>
</template>

<style scoped>
.content {
  background-color: rgb(181, 226, 230);
  border-radius: 15px;
  align-content: center;
}
</style>
