<template>
  <div class="dashboard-wrapper">
    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: "AdminDashboard",
};
</script>

<style scoped>
.dashboard-wrapper {
  width: 90%;
  max-width: 1000px;
  margin: 0 auto;
  color: #ffffff;
}
</style>