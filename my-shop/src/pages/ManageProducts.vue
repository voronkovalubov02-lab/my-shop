<template>
  <div class="search-page">
    <h1>Пошук товарів</h1>
    <input
      v-model="searchQuery"
      class="search-input"
      placeholder="Введіть назву товару"
    />
    <ManageCart />
    <ProductList :products="filteredProducts" />
  </div>
</template>

<script>
import ManageCart from '@/components/ManageCart.vue';
import ProductList from '@/components/ProductList.vue';
import { ref, computed, provide } from "vue";

export default {
  components: {
    ProductList,
    ManageCart,
  },
  setup() {
    const searchQuery = ref("");
    const cartItems = ref([]);
    const products = ref([
      {
        name: "Смартфон Samsung Galaxy S23",
        price: 35000,
        image: "https://img.freepik.com/free-photo/white-cell-phone-box-background_58702-4721.jpg",
      },
      {
        name: "Ноутбук Apple MacBook Air M2",
        price: 58000,
        image: "https://img.freepik.com/free-photo/workplace-with-laptop-stand-near-eyeglasses_23-2148040478.jpg",
      },
      {
        name: "Бездротові навушники Sony",
        price: 7800,
        image: "https://img.freepik.com/free-photo/closeup-shot-white-wireless-headphones-with-their-case-white-background_181624-31412.jpg",
      },
      {
        name: "Механічна клавіатура HyperX",
        price: 4500,
        image: "https://img.freepik.com/free-photo/top-view-keyboard-mouse-arrangement_23-2149386333.jpg",
      },
      {
        name: "Смарт-годинник Apple Watch Series 9",
        price: 17000,
        image: "https://img.freepik.com/free-photo/modern-sport-adult-hand-lifestyle_1127-2745.jpg",
      },
      {
        name: "Портативна колонка JBL Series 1",
        price: 5200,
        image: "https://img.freepik.com/free-photo/still-life-tech-device_23-2150722602.jpg",
      },
      {
        name: "Телевізор Samsung 4K QLED",
        price: 28000,
        image: "https://img.freepik.com/free-photo/landscape-nature-scene-tv-appliance-generative-ai_188544-12122.jpg",
      },
      {
        name: "Фітнес-браслет Xiaomi Mi Band 7",
        price: 1800,
        image: "https://img.freepik.com/free-photo/futuristic-virtual-reality-headset-illuminates-dark-studio-shot-generated-by-ai_188544-13298.jpg",
      },
      {
        name: "Ноутбук Apple MacBook Air 15.3 M5 16/512GB 2026 (MDVH4UA/A) Midnight",
        price: 82000,
        image: "https://content2.rozetka.com.ua/goods/images/big/655331043.jpg",
      },
      {
        name: "Ноутбук Acer Swift Lite 16 SFL16-31P-34N6 (NX.D4WEU.001) Silver",
        price: 27999,
        image: "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/0/1/01_sfl16-31p.jpg",
      },
      {
        name: "Ноутбук ASUS TUF Gaming F16 FX607VJB-RL104 Mecha Gray",
        price: 52999,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS1D3mtidlt_w--09vCBDIQmOPWuOtc0KteXfrNaQYfPYFwZHHW2-NtU1jR9Whf7OiFQ6GOicsbrtO656wRd3E0hGgKkWcsTw",
      },
      {
        name: "Ноутбук GIGABYTE Gaming A16 3thk3ua893sd",
        price: 69782,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTHXfk3YCfDmTfl8S-9H0g7u0WRowzKVOW-bq15-pD5b5nxmyCm4sR3QY_Nz6oL1m-jHGhxrxM04eoeNjBAY-DjwPyAUMu0",
      },
    ]);

    const filteredProducts = computed(() => {
      const query = searchQuery.value.trim().toLowerCase();
      if (!query) {
        return products.value;
      }
      return products.value.filter((product) =>
        product.name.toLowerCase().includes(query)
      );
    });

    const totalPrice = computed(() => {
      return cartItems.value.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    });

    function addToCart(product) {
      cartItems.value.push(product);
    }

    function removeItem(index) {
      cartItems.value.splice(index, 1);
    }

    provide("cartItems", cartItems);
    provide("totalPrice", totalPrice);
    provide("addToCart", addToCart);
    provide("removeItem", removeItem);

    return {
      searchQuery,
      products,
      filteredProducts,
    };
  },
};
</script>

<style scoped>
.search-page {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  text-align: center;
  box-sizing: border-box;
}

h1 {
  font-size: 26px;
  color: #c30000;
  margin: 0 0 16px 0;
}

.search-input {
  width: 100%;
  max-width: 400px;
  padding: 10px 14px;
  margin-bottom: 24px;
  font-size: 16px;
  border: 2px solid #8b1414;
  border-radius: 8px;
  outline: none;
  background: #1a0808;
  color: #ffffff;
  box-sizing: border-box;
}

.search-input::placeholder {
  color: #c9a7a7;
}

@media (max-width: 600px) {
  .search-page {
    padding: 14px 12px;
  }

  h1 {
    font-size: 22px;
    margin-bottom: 12px;
  }

  .search-input {
    margin-bottom: 18px;
    font-size: 15px;
  }
}
</style>