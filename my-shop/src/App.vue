<template>
  <img alt="Vue logo" src="./assets/logo.png">
<ProductList/>
<ReviewsComponent/>
<ComponentFooter/>
</template>
<script>
import ComponentFooter from './components/ComponentFooter.vue';
import ProductList from './components/ProductList.vue';
import ReviewsComponent from './components/ReviewsComponent.vue';
export default {
  name: 'App',
  components: {
  ProductList,
  ReviewsComponent,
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
  background-color: rgb(89, 60, 116);


  display: flex;
  flex-direction: column;
  align-items: center; 
  gap: 24px;
}
</style>