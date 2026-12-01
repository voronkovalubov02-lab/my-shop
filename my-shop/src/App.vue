<template>
  <img alt="Vue logo" src="./assets/logo.png">
<router-view></router-view>
<ComponentFooter/>
</template>
<script>
import ComponentFooter from './components/ComponentFooter.vue';
export default {
  name: 'App',
  components: {
  ComponentFooter,
  }
}
</script>
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin-top: 60px;
  background-color: rgb(47, 23, 70);


  display: flex;
  flex-direction: column;
  align-items: center; 
  gap: 24px;
}
</style>