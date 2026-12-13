<template>
  <div class="My-cart">
    <h2>Кошик покупок</h2>
    <p v-if="cartItems.length === 0" class="empty-text">Кошик порожній</p>
    <ul v-else>
      <li v-for="(item, index) in cartItems" :key="index">
        <div class="item-info">
          <img :src="item.image" :alt="item.name" class="cart-img" />
          <span class="item-title">{{ item.name }} — {{ item.price }} грн</span>
        </div>
        <button type="button" @click="removeItem(index)">Видалити</button>
      </li>
    </ul>
    <p v-if="cartItems.length > 0" class="total-price">
      Загальна сума: {{ totalPrice }} грн
    </p>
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
  width: 100%;
  margin: 20px auto;
  max-width: 600px;
  padding: 16px;
  background-color: #1a0808;
  border: 1px solid #8b1414;
  border-radius: 12px;
  color: #ffffff;
  text-align: left;
  box-sizing: border-box;
}

.My-cart h2 {
  margin: 0 0 12px 0;
  color: #c30000;
  font-size: 20px;
}

.empty-text,
.total-price {
  margin: 10px 0 0 0;
  color: #ffffff;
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
  padding: 10px 0;
  border-bottom: 1px solid #471616;
}

.My-cart li:last-child {
  border-bottom: none;
}

.item-info {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.cart-img {
  width: 50px;
  height: 50px;
  border-radius: 6px;
  object-fit: cover;
  flex-shrink: 0;
}

.item-title {
  color: #ffffff;
  word-break: break-word;
}

.My-cart button {
  background-color: #a91d22;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 8px 12px;
  cursor: pointer;
  flex-shrink: 0;
}

@media (max-width: 600px) {
  .My-cart {
    padding: 14px;
  }

  .My-cart li {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .My-cart button {
    width: 100%;
  }
}
</style>