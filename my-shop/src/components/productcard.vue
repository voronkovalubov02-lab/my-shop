<template>
  <div class="product_card">
    <img :src="image" :alt="name" class="product-image" />
    <h2>{{ name }}</h2>
    <p>{{ description }}</p>
    <p class="price">{{ price }} грн</p>
    <button class="by-button" @click="handleAddToCart">Купити</button>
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
  border-radius: 16px;
  padding: 20px;
  width: 280px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 16px;
}

.product_card h2 {
  font-size: 20px;
  color: #c30000;
  margin: 0 0 8px 0;
  font-weight: 600;
}

.product_card p {
  font-size: 14px;
  color: #7f8c8d;
  margin: 0 0 16px 0;
}

.price {
  font-size: 22px;
  font-weight: 700;
  color: #8b0000;
  margin: 0 0 16px 0;
}

.by-button {
  background-color: #a91d22;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
}

.by-button:hover {
  background-color: #801217;
}
</style>