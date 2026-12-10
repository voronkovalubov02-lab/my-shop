<template>
    <div>
        <h2>Адмін-панель</h2>
        <p>Вітаємо, {{ username }}!</p>
        <button v-on:click="logout">Вийти</button>
    </div>
</template>

<script>
export default {
    data() {
        return {
            username: localStorage.getItem("authUser") || ""
        };
    },
    methods: {
        logout() {
            localStorage.removeItem("authUser");
            this.$router.push("/");
        }
    },
    beforeMount() {
        if (!this.username) {
            this.$router.push("/login");
        }
    }
}
</script>

<style scoped>
.admin-container {
  width: 300px;
  margin: 50px auto;
  padding: 20px;
  background-color: #1a0808;
  border: 1px solid #8b0000;
  color: #ffffff;
}

.admin-container h2 {
  margin: 0 0 15px 0;
  text-align: center;
}

.admin-container p {
  margin: 0 0 15px 0;
  text-align: center;
}

.admin-container button {
  width: 100%;
  padding: 8px;
  background-color: #c30000;
  border: none;
  color: #ffffff;
  cursor: pointer;
}
</style>