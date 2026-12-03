<template>
  <div class="ProductList">
    <ProductCard
      v-for="(product, index) in products"
      :key="product.id || index"
      :name="product.name"
      :description="product.description"
      :price="product.price"
      :image="product.image"
    />
  </div>
</template>

<script>
import ProductCard from './ProductCard.vue';

export default {
  components: {
    ProductCard,
  },
  props: {
    products: {
      type: Array,
      required: true, 
    },
  },
};
</script>

<style scoped>
.ProductList {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
}

</style>