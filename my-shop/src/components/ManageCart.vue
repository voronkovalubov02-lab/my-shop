<template>
  <div class="My-cart">
    <h2>Кошик покупок</h2>
    <p v-if="cartItems.length === 0">Кошик порожній</p>
    <ul v-else>
      <li v-for="(item, index) in cartItems" :key="index">
        <img :src="item.image" :alt="item.name" width="50" />
        {{ item.name }} - {{ item.price }} грн
        <button @click="removeItem(index)">Видалити</button>
      </li>
    </ul>
    <p v-if="cartItems.length > 0">Загальна сума: {{ totalPrice }} грн</p>
  </div>
</template>

<script>
import { inject } from "vue";

export default {
  setup() {
    const cartItems = inject("cartItems");
    const totalPrice = inject("totalPrice");
    const removeItem = inject("removeItem");

    return {
      cartItems,
      totalPrice,
      removeItem,
    };
  },
};
</script>

<style scoped>
.My-cart {
  margin: 20px auto;
  max-width: 600px;
  padding: 16px;
  background-color: #1a0808;
  border: 1px solid #8b1414;
  border-radius: 12px;
  color: #ffffff;
  text-align: left;
}

.My-cart h2 {
  margin-top: 0;
  color: #c30000;
}

.My-cart ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.My-cart li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #471616;
}

.My-cart li:last-child {
  border-bottom: none;
}

.My-cart img {
  border-radius: 6px;
  object-fit: cover;
}

.My-cart button {
  background-color: #a91d22;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
}

.My-cart button:hover {
  background-color: #801217;
}
</style>