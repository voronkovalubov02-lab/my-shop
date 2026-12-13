<template>
  <div class="login-container">
    <h2>Авторизація</h2>
    <input v-model="username" type="text" placeholder="Логін" />
    <input v-model="password" type="password" placeholder="Пароль" />
    <button v-on:click="login">Увійти</button>
    <p v-if="message" class="error">{{ message }}</p>
  </div>
</template>

<script>
export default {
  name: "LoginPage",
  data() {
    return {
      username: "",
      password: "",
      message: "",
      users: []
    };
  },
  async mounted() {
    try {
      const response = await fetch(`${process.env.BASE_URL}admin.json`);
      if (!response.ok) {
        throw new Error("HTTP error: " + response.status);
      }
      this.users = await response.json();
    } catch (error) {
      console.error("Помилка при завантаженні JSON:", error);
      this.message = "Помилка сервера. Спробуйте пізніше.";
    }
  },
  methods: {
    login() {
      this.message = "";
      const cleanUsername = this.username.trim();

      if (!cleanUsername || !this.password) {
        this.message = "Введіть логін та пароль!";
        return;
      }

      const user = this.users.find(
        (u) => u.username === cleanUsername && u.password === this.password
      );

      if (user) {
        localStorage.setItem("authUser", user.username);
        window.dispatchEvent(new Event("auth-changed"));
        this.$router.push("/admin/products");
      } else {
        this.message = "Невірний логін або пароль!";
      }
    }
  }
};
</script>

<style scoped>
.login-container {
  width: 300px;
  max-width: 92%;
  margin: 40px auto;
  padding: 20px;
  background-color: #1a0808;
  border: 1px solid #8b0000;
  color: #ffffff;
  box-sizing: border-box;
}

.login-container h2 {
  margin: 0 0 15px 0;
  text-align: center;
}

.login-container input {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
  background-color: #471616;
  border: 1px solid #8b0000;
  color: #ffffff;
  box-sizing: border-box;
  outline: none;
}

.login-container button {
  width: 100%;
  padding: 8px;
  background-color: #c30000;
  border: none;
  color: #ffffff;
  cursor: pointer;
  box-sizing: border-box;
}

.error {
  margin-top: 10px;
  color: #ff6666;
}
</style>