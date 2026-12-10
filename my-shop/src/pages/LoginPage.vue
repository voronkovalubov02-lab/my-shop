<template>
    <div class="Login-conteiner">
        <h2 >Авторізація</h2>
        <input v-model="username" type="text" placeholder="Логін">
        <input  v-model="password"  type="password" placeholder="Пароль">
        <button v-on:click="login">Увійти</button>
        <p v-if="message" class="error">{{ message }}</p>
    </div>
</template>

<script>
export default {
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
      const response = await fetch('/admin.json');
      if (!response.ok) {
        throw new Error('HTTP error: ' + response.status);
      }
      this.users = await response.json();
    } catch (error) {
      console.error("Помилка при завантаженні JSON:", error);
      this.message = "Помилка сервера. Спробуйте пізніше.";
    }
  },
  methods:{
    login:function(){
        if(!this.username || !this.password){
            this.message = "Введіть логін та пароль!";
            return;
        }

        const user = this.users.find(function(u){
            return u.username === this.username && u.password === this.password;
        }.bind(this));

        if(user){
            localStorage.setItem('authUser', this.username);
            this.$router.push('/profile');

        }
    }
  }
};
</script>

<style scoped>
.Login-conteiner {
  width: 300px;
  margin: 50px auto;
  padding: 20px;
  background-color: #1a0808;
  border: 1px solid #8b0000;
  color: #ffffff;
}

.Login-conteiner h2 {
  margin: 0 0 15px 0;
  text-align: center;
}

.Login-conteiner input {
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

.Login-conteiner button {
  width: 100%;
  padding: 8px;
  background-color: #c30000;
  border: none;
  color: #ffffff;
  cursor: pointer;
}

.error {
  margin-top: 10px;
  color: #ff6666;
}
</style>