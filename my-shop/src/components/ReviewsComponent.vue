<template>
  <div class="reviews-wrapper">
    <div class="controls-bar">
      <div class="filter-bar">
        <label for="ratingFilter">Фільтрувати за рейтингом:</label>
        <select id="ratingFilter" v-model="selectedRating">
          <option value="">Всі</option>
          <option value="5">5 зірок</option>
          <option value="4">4 зірки</option>
          <option value="3">3 зірки</option>
          <option value="2">2 зірки</option>
          <option value="1">1 зірка</option>
        </select>
      </div>

      <div class="sort-bar">
        <label for="ratingSort">Сортувати за оцінкою:</label>
        <select id="ratingSort" v-model="sortOrder">
          <option value="default">Без сортування</option>
          <option value="desc">Від вищої до нижчої</option>
          <option value="asc">Від нижчої до вищої</option>
        </select>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th class="col-name">Name</th>
          <th class="col-rating">Rating</th>
          <th class="col-comment">Comment</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(review, index) in filteredReviews" :key="index">
          <td data-label="Name" class="col-name">{{ review.Name }}</td>
          <td data-label="Rating" class="col-rating">{{ review.Rating }}</td>
          <td data-label="Comment" class="col-comment">{{ review.Comment }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import Papa from 'papaparse';

export default {
  name: 'ReviewsComponent',
  data() {
    return {
      selectedRating: '',
      sortOrder: 'default',
      reviews: [],
    };
  },
  computed: {
    filteredReviews() {
      let list = [...this.reviews];

      if (this.selectedRating) {
        list = list.filter(
          (review) => String(review.Rating).trim() === this.selectedRating
        );
      }

      if (this.sortOrder === 'desc') {
        list.sort((a, b) => Number(b.Rating) - Number(a.Rating));
      } else if (this.sortOrder === 'asc') {
        list.sort((a, b) => Number(a.Rating) - Number(b.Rating));
      }

      return list;
    },
  },
  created() {
    const csvContent = `
Name,Rating,Comment
Іван,5,Дякую за швидку доставку
Ольга,5,Все супер! Буду замовляти ще
Андрій,5,Обслуговування, як завжди - на висоті
Марина,4,Все чудово! Покупкою задоволена, але коробка була прим'ята.
Сергій,5,Рекомендую цей чудовий магазин усім!
Данило,5,Дуже демократичні ціни. Я завжди купую лише тут.
Матвій,5,Дякую за подарунок до покупки - завжди радуєте приємними сюрпризами.
Анна,5,Дякую за чудові знижки
Раймонд,4,Як завжди все кльово, але малий термін гарантії для годинника, хотілося б довше.
    `;

    Papa.parse(csvContent.trim(), {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        this.reviews = result.data;
      },
    });
  },
};
</script>

<style scoped>
.reviews-wrapper {
  width: 90%;
  max-width: 900px;
  margin: 30px auto;
}

.controls-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 15px;
  color: #ffffff;
}

.filter-bar,
.sort-bar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.controls-bar select {
  padding: 6px 10px;
  background-color: #471616;
  color: #ffffff;
  border: 1px solid #8b0000;
  outline: none;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  background-color: #1a0808;
  color: #c30000;
  padding: 8px 12px;
  border: 1px solid #471616;
  text-align: left;
  vertical-align: top;
}

.col-name {
  width: 150px;
  white-space: nowrap;
}

.col-rating {
  width: 95px;
  white-space: nowrap;
  text-align: center;
}

th.col-rating {
  text-align: center;
}

.col-comment {
  word-break: break-word;
}

@media (max-width: 600px) {
  .reviews-wrapper {
    width: 95%;
    margin: 20px auto;
  }

  .controls-bar {
    flex-direction: column;
    gap: 10px;
  }

  .filter-bar,
  .sort-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }

  .controls-bar select {
    width: 100%;
    box-sizing: border-box;
  }

  table,
  thead,
  tbody,
  tr,
  th,
  td {
    display: block;
    width: 100%;
    box-sizing: border-box;
  }

  thead {
    display: none;
  }

  tr {
    margin-bottom: 12px;
    border: 1px solid #8b0000;
  }

  .col-name,
  .col-rating,
  .col-comment {
    width: 100%;
    white-space: normal;
    text-align: left;
  }

  td {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    text-align: right;
  }

  td.col-rating,
  td.col-comment {
    text-align: right;
  }

  td::before {
    content: attr(data-label);
    font-weight: bold;
    color: #ffffff;
    text-align: left;
    flex-shrink: 0;
  }
}
</style>