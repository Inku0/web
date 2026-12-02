<script setup>
import {RouterLink} from "vue-router";
import {computed, onBeforeUnmount, onMounted, ref} from "vue";
import router from "@/router/index.js";
import {store} from "@/store/store.js";

const loggedIn = computed(() => store.getters.getLoggedIn);
const email = computed(() => store.getters.getEmail);
const showDropDown = ref(false);

const handleProfileClick = () => {
  if (loggedIn.value) {
    showDropDown.value = !showDropDown.value;
  }
};

const handleLogoutClick = async () => {
  try {
    const response = await fetch("http://localhost:3000/auth/logout", {
      credentials: "include",
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error);
    }

    await store.dispatch("logOut");
    await store.dispatch("clearEmail");
    hideDropdown();
    await router.push("/login");
  } catch (error) {
    console.error("server error while trying to log out: ", error);
  }
};

const hideDropdown = () => {
  showDropDown.value = false;
};

onMounted(() => {
  window.addEventListener("click", hideDropdown);
  window.addEventListener("blur", hideDropdown);
});

onBeforeUnmount(() => {
  window.removeEventListener("click", hideDropdown);
  window.removeEventListener("blur", hideDropdown);
});
</script>

<template>
  <header>
    <nav>
      <ul class="navbar-links">
        <li><RouterLink to="/">Home</RouterLink></li>
        <li>|</li>
        <li><RouterLink to="/contact">Contact</RouterLink></li>
      </ul>
      <div @click.stop class="navbar-pfp">
        <RouterLink v-if="!loggedIn" to="/login">
          <img class="user-pfp" id="userPfp" alt="User's profile picture" src="@/assets/me.svg" />
        </RouterLink>
        <button
          v-else
          aria-label="Open profile drop-down menu"
          :aria-expanded="showDropDown"
          @click="handleProfileClick"
        >
          <img class="user-pfp" id="userPfp" alt="User's profile picture" src="@/assets/me.svg" />
        </button>
        <div v-if="showDropDown" class="dropdown-menu" id="dropdownMenu">
          <p class="user-email" id="dropdownEmail">{{ email }}</p>
          <hr>
          <button @click="handleLogoutClick" class="logout-button" id="logoutButton">Logout</button>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped>
nav {
  display: flex;
  justify-content: space-between;
  background-color: rgb(151, 168, 170);
  border-radius: 0 0 10px 10px;
}

.navbar-links {
  display: flex;
  justify-content: space-between;
  gap: 1vw;
  li {
    align-content: center;
    list-style: none;
  }
}

li,
div {
  a,
  button {
    text-decoration: none;
    color: #141515;
    border-radius: 5px;
    padding: 1rem;
    transition: background-color 0.2s ease;
  }
  button {
    background-color: rgb(151, 168, 170);
    border: none;
    cursor: pointer;
  }
  a:hover,
  button:hover {
    background-color: rgb(180, 199, 200);
  }
}

/* Dropdown menu styling */
.navbar-pfp {
  display: flex;
  flex-direction: column;
  position: relative;
  p {
    margin: 0;
  }
  & a,
  button {
    display: flex;
    padding: 0.5rem;
    justify-content: center;
  }
}
.navbar-pfp .user-pfp {
  width: 40px;
  object-fit: fill;
  border-radius: 25%;
}

.dropdown-menu {
  position: absolute;
  right: 0;
  top: 100%;
  margin-top: 8px;
  background-color: rgb(151, 170, 172);
  min-width: 200px;
  box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  padding: 15px;
  z-index: 9999;
}

.dropdown-menu .user-email {
  font-weight: 700;
  font-size: 1rem;
  color: #141515;
  margin: 0 0 12px 0;
  word-break: break-all;
}

.dropdown-menu .logout-button {
  display: block;
  text-decoration: none;
  color: #be1e0d;
  font-weight: bold;
  font-size: 1rem;
  padding: 8px 0 0;
}

.dropdown-menu .logout-button:hover {
  text-decoration: underline;
}
</style>
