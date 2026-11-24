<template>
  <footer class="footer">
    <div class="container">
      <div class="column">
        <h3 class="logo">MY SHOP</h3>
        <p class="desc">
          Найкраща електроніка та сучасні гаджети за вигідними цінами з доставкою по всій Україні.
        </p>
      </div>

      <div class="column">
        <h4 class="title">Каталог</h4>
        <ul class="links">
          <li><a href="#">Смартфони</a></li>
          <li><a href="#">Ноутбуки</a></li>
          <li><a href="#">навушники</a></li>
          <li><a href="#">Аксесуари</a></li>
        </ul>
      </div>

      <div class="column">
        <h4 class="title">Контакти</h4>
        <ul class="links">
          <li>Телефон: +38 (099) 123 45 67</li>
          <li>Email: support@myshop</li>
          <li>Графік: Пн-Чт 09:00 - 20:00</li>
        </ul>
      </div>
    </div>

    <div class="bottom">
      <p>© 2026 My Shop. Всі права захищено.</p>
    </div>
  </footer>
</template>

<script>
export default {
  name: "FooterComponent"
}
</script>

<style scoped>
.footer {
  background-color: #140808;
  color: #e0e0e0;
  width: 100%;
  margin-top: 50px;
}

.container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  max-width: 1200px;
  width: 90%;
  margin: 0 auto;
  padding: 40px 0px;
  gap: 30px;
}

.column {
  width: 30%;
}

.logo {
  color: #b30000;
  font-size: 24px;
  margin-top: 0px;
  margin-bottom: 15px;
  letter-spacing: 1px;
}

.desc {
  font-size: 14px;
  color: #b0b0b0;
}

.title {
  color: #ffffff;
  font-size: 18px;
  margin-top: 0px;
  margin-bottom: 15px;
}

.links {
  list-style: none;
  padding: 0px;
  margin: 0px;
}

.links li {
  margin-bottom: 10px;
  font-size: 14px;
  color: #cccccc;
}

.links a {
  color: #cccccc;
  text-decoration: none;
  transition: 0,7s;
}

.links a:hover {
  color: #ff3333;
}
.bottom{
    text-align: center;
    color:#ff3333 ;
}
</style>