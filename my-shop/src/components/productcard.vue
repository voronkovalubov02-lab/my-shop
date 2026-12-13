<template>
  <div class="product_card">
    <img :src="image" :alt="name" class="product-image" />
    <h2>{{ name }}</h2>
    <p v-if="description">{{ description }}</p>
    <p class="price">{{ price }} грн</p>
    <button type="button" class="by-button" @click="handleAddToCart">Купити</button>
  </div>
</template>

<script setup>
/* global defineProps */
import { inject } from 'vue';

const props = defineProps({
  name: String,
  description: String,
  price: Number,
  image: String,
});

const addToCart = inject("addToCart");

function handleAddToCart() {
  if (addToCart) {
    addToCart({
      name: props.name,
      price: props.price,
      image: props.image,
    });
  }
}
</script>

<style scoped>
.product_card {
  background-color: #1a0808;
  border: 1px solid #8b1414;
  border-radius: 16px;
  padding: 18px;
  width: 280px;
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.product-image {
  width: 100%;
  height: 190px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 14px;
}

.product_card h2 {
  font-size: 18px;
  color: #ffffff;
  margin: 0 0 8px 0;
  font-weight: 600;
}

.product_card p {
  font-size: 14px;
  color: #e0c8c8;
  margin: 0 0 12px 0;
  word-break: break-word;
}

.price {
  font-size: 20px;
  font-weight: 700;
  color: #c30000;
  margin-top: auto;
  margin-bottom: 14px;
}

.by-button {
  background-color: #a91d22;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  box-sizing: border-box;
}

@media (max-width: 600px) {
  .product_card {
    width: 100%;
    max-width: 340px;
    padding: 16px;
  }

  .product-image {
    height: 170px;
  }
}
</style>