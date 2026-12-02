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
          <li>Name: Abc Def</li>
          <li>E-mail: Abc@Def.org</li>
          <li>Phone nr: +999 9999 9999</li>
          <li>Bank Account nr: XZ12 5678 9012 3456</li>
        </ul>
      </div>
      <RightAside />
    </main>
  </div>
</template>

<style scoped>
  .content {
    background-color: #c6e0ff;
    border-radius: 15px;
  }
</style>
