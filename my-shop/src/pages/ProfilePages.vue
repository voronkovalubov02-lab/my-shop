<template>
  <div class="admin-container">
    <h2>Особистий кабінет</h2>
    <p class="welcome-text">Вітаємо, {{ username }}!</p>

    <div class="profile-card">
      <img
        v-if="photo"
        :src='"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh9v8evFQ8w0JGd7XzEOr6FCxTyD92mYWkXXOZY2-v0K-X5T5_pJpIXj4&s"'
        alt="Фото користувача"
        class="profile-photo"
      />
      <p><strong>Ім'я:</strong> {{ name }}</p>
      <p><strong>Роль:</strong> {{ role }}</p>
      <p><strong>Телефон:</strong> {{ phone }}</p>
      <p><strong>Email:</strong> {{ email }}</p>
    </div>

    <div class="logo-settings">
      <h3>Логотип сайту</h3>
      <input
        v-model="logoInput"
        type="text"
        placeholder="Вставте посилання на логотип"
        class="logo-input"
      />
      <button type="button" class="logo-btn" v-on:click="saveLogoUrl">
        Зберегти посилання
      </button>
      <input
        type="file"
        accept="image/*"
        v-on:change="handleLogoFile"
        class="logo-file"
      />
      <button type="button" class="reset-logo-btn" v-on:click="resetLogo">
        Повернути стандартний логотип
      </button>
    </div>

    <button class="logout-btn" v-on:click="logout">Вийти</button>
  </div>
</template>

<script>
const DEFAULT_LOGO = `${process.env.BASE_URL}logo.png`;

export default {
  name: "ProfilePages",
  data() {
    return {
      username: "",
      name: "",
      role: "",
      phone: "",
      email: "",
      photo: "",
      logoInput: localStorage.getItem("siteLogo") || DEFAULT_LOGO
    };
  },
  async mounted() {
    try {
      const savedUser = localStorage.getItem("authUser");
      if (savedUser) {
        this.username = savedUser;
      } else {
        this.$router.push("/");
        return;
      }

      const response = await fetch(`${process.env.BASE_URL}admin.json`);
      if (!response.ok) {
        throw new Error("HTTP помилка: " + response.status);
      }

      const users = await response.json();
      const currentUser = users.find((user) => user.username === this.username);

      if (currentUser) {
        this.name = currentUser.name;
        this.role = currentUser.role;
        this.phone = currentUser.phone;
        this.email = currentUser.email;
        this.photo = currentUser.photo || "";
      } else {
        console.warn("Користувач не знайдений у JSON");
      }
    } catch (error) {
      console.error("Помилка завантаження JSON:", error);
    }
  },
  methods: {
    saveLogoUrl() {
      const trimmed = this.logoInput.trim();
      if (!trimmed) return;
      localStorage.setItem("siteLogo", trimmed);
      window.dispatchEvent(new Event("logo-changed"));
    },
    handleLogoFile(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || "");
        this.logoInput = result;
        localStorage.setItem("siteLogo", result);
        window.dispatchEvent(new Event("logo-changed"));
      };
      reader.readAsDataURL(file);
    },
    resetLogo() {
      this.logoInput = DEFAULT_LOGO;
      localStorage.removeItem("siteLogo");
      window.dispatchEvent(new Event("logo-changed"));
    },
    logout() {
      localStorage.removeItem("authUser");
      window.dispatchEvent(new Event("auth-changed"));
      this.$router.push("/");
    }
  }
};
</script>

<style scoped>
.admin-container {
  width: 340px;
  max-width: 92%;
  margin: 40px auto;
  padding: 20px;
  background-color: #1a0808;
  border: 1px solid #8b0000;
  color: #ffffff;
  box-sizing: border-box;
}

.admin-container h2 {
  margin: 0 0 10px 0;
  text-align: center;
  color: #ffffff;
}

.welcome-text {
  margin: 0 0 16px 0;
  text-align: center;
  color: #ffffff;
}

.profile-card {
  background-color: #471616;
  border: 1px solid #8b0000;
  padding: 15px;
  margin-bottom: 16px;
}

.profile-photo {
  display: block;
  width: 110px;
  height: 110px;
  object-fit: cover;
  margin: 0 auto 14px auto;
  border: 1px solid #a91d22;
}

.profile-card p {
  margin: 8px 0;
  color: #ffffff;
  text-align: left;
  word-break: break-word;
}

.logo-settings {
  background-color: #471616;
  border: 1px solid #8b0000;
  padding: 14px;
  margin-bottom: 16px;
}

.logo-settings h3 {
  margin: 0 0 10px 0;
  font-size: 16px;
  color: #ffffff;
  text-align: center;
}

.logo-input {
  display: block;
  width: 100%;
  margin-bottom: 8px;
  padding: 8px;
  background-color: #1a0808;
  border: 1px solid #8b0000;
  color: #ffffff;
  box-sizing: border-box;
  outline: none;
}

.logo-btn,
.reset-logo-btn {
  width: 100%;
  padding: 8px;
  background-color: #c30000;
  border: 1px solid #a91d22;
  color: #ffffff;
  cursor: pointer;
  box-sizing: border-box;
  margin-bottom: 8px;
}

.reset-logo-btn {
  margin-bottom: 0;
  background-color: #1a0808;
}

.logo-file {
  display: block;
  width: 100%;
  margin-bottom: 8px;
  color: #ffffff;
  font-size: 13px;
}

.logout-btn {
  width: 100%;
  padding: 10px;
  background-color: #c30000;
  border: 1px solid #a91d22;
  color: #ffffff;
  font-size: 15px;
  cursor: pointer;
  box-sizing: border-box;
}
</style>