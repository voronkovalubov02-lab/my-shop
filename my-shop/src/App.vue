<template>
  <div id="app-root">
    <header class="top-header">
      <img :src="logoUrl" alt="MY SHOP" class="site-logo" />

      <nav v-if="isLoggedIn && $route.path !== '/'" class="main-nav">
        <router-link to="/admin/products">Товари</router-link>
        <router-link to="/admin/reviews">Відгуки</router-link>
        <router-link to="/profile">Особистий кабінет</router-link>
      </nav>
    </header>

    <router-view></router-view>
    <ComponentFooter />
  </div>
</template>

<script>
import ComponentFooter from './components/ComponentFooter.vue';

const DEFAULT_LOGO = `${process.env.BASE_URL}logo.png`;

export default {
  name: 'App',
  components: {
    ComponentFooter,
  },
  data() {
    return {
      isLoggedIn: Boolean(localStorage.getItem('authUser')),
      logoUrl: localStorage.getItem('siteLogo') || DEFAULT_LOGO,
    };
  },
  created() {
    window.addEventListener('auth-changed', this.syncAuthState);
    window.addEventListener('logo-changed', this.syncLogoState);
  },
  beforeUnmount() {
    window.removeEventListener('auth-changed', this.syncAuthState);
    window.removeEventListener('logo-changed', this.syncLogoState);
  },
  watch: {
    '$route.path'() {
      this.syncAuthState();
    },
  },
  methods: {
    syncAuthState() {
      this.isLoggedIn = Boolean(localStorage.getItem('authUser'));
    },
    syncLogoState() {
      this.logoUrl = localStorage.getItem('siteLogo') || DEFAULT_LOGO;
    },
  },
};
</script>

<style>
html,
body {
  margin: 0;
  padding: 0;
  background-color: #471616;
  color: #ffffff;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #ffffff;
  background-color: #471616;
  min-height: 100vh;
}

#app-root {
  width: 100%;
  padding-top: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
}

.top-header {
  width: 90%;
  max-width: 1000px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-sizing: border-box;
}

.site-logo {
  height: 120px;
  width: auto;
  object-fit: contain;
  border: none;
  background: transparent;
  flex-shrink: 0;
}

.main-nav {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  align-items: center;
  gap: 20px;
  padding: 16px 28px;
  background-color: #1a0808;
  border: 1px solid #a91d22;
  border-radius: 8px;
  box-sizing: border-box;
}

.main-nav a {
  color: #ffffff;
  text-decoration: none;
  font-weight: bold;
  font-size: 16px;
}

.main-nav a.router-link-active {
  color: #c30000;
}

@media (max-width: 720px) {
  #app-root {
    padding-top: 18px;
    gap: 10px;
  }

  .top-header {
    width: 92%;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .site-logo {
    height: 96px;
  }

  .main-nav {
    width: 100%;
    flex: none;
    justify-content: center;
    gap: 14px;
    padding: 12px 16px;
  }

  .main-nav a {
    font-size: 14px;
  }
}
</style>