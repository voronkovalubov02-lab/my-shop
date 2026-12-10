<template>
    <div class="">
        <nav>
            <router-link to = "/admin/products" active-class="active-link">Головна</router-link>
            <router-link to = "/admin/reviews" active-class="active-link">Відгуки</router-link>
            <router-link to = "/login">Особистий кабінет</router-link>
            
        </nav>

        <main>
            <router-view/>
        </main>
    </div>
</template>
<script>
export default{
    name:'AdminDashboard',
};
</script>
<style scoped>
div {
  width: 90%;
  max-width: 1000px;
  margin: 0 auto;
  color: #ffffff;
}

nav {
  display: flex;
  justify-content: center;
  margin: 20px auto;
  gap: 24px;
  padding: 14px 20px;
  background-color: #1a0808;
  border: 1px solid #8b1414;
  border-radius: 12px;
}
nav a{
  text-decoration: none;
  color: #c30000;
}
</style>