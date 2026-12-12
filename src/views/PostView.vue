<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const post = ref(null);
const loading = ref(true);
const error = ref(null);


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