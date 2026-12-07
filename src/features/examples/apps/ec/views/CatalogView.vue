<script setup lang="ts">
import { computed, ref } from "vue";
import {
  browse,
  type Category,
  CATEGORY_LABELS,
  CATEGORY_OPTIONS,
  formatPrice,
  PRODUCTS,
  type Sort,
  SORT_OPTIONS,
} from "../model";
import { addToCart, shop } from "../state";
import { useKit } from "../../../../../shared/useKit";

const { Button, Card, Select, Tag, TextInput } = useKit();

const query = ref("");
const category = ref<Category | "all">("all");
const sort = ref<Sort>("featured");

const products = computed(() => browse(PRODUCTS, { query: query.value, category: category.value, sort: sort.value }));
const inCart = (id: string) => shop.cart.find((line) => line.productId === id)?.quantity ?? 0;

const setCategory = (value: string) => (category.value = value as Category | "all");
const setSort = (value: string) => (sort.value = value as Sort);
</script>

<template>
  <section aria-label="Catalog" class="catalog">
    <div class="toolbar">
      <div class="field">
        <TextInput v-model="query" aria-label="Search products" placeholder="Search" />
      </div>
      <div class="field">
        <Select
          :model-value="category"
          :options="CATEGORY_OPTIONS"
          aria-label="Category"
          @update:model-value="setCategory"
        />
      </div>
      <div class="field">
        <Select :model-value="sort" :options="SORT_OPTIONS" aria-label="Sort by" @update:model-value="setSort" />
      </div>
    </div>

    <ul class="grid">
      <li v-for="product in products" :key="product.id">
        <Card>
          <article class="product">
            <p aria-hidden="true" class="art">{{ product.emoji }}</p>
            <div class="meta">
              <span class="category">{{ CATEGORY_LABELS[product.category] }}</span>
              <Tag v-if="product.badge" :tone="product.badge.tone">{{ product.badge.label }}</Tag>
            </div>
            <h2 class="name">{{ product.name }}</h2>
            <p class="price">{{ formatPrice(product.price) }}</p>
            <div class="actions">
              <Button variant="primary" :aria-label="`Add ${product.name} to cart`" @click="addToCart(product.id)">
                Add to cart
              </Button>
              <span v-if="inCart(product.id)" class="in-cart">{{ inCart(product.id) }} in cart</span>
            </div>
          </article>
        </Card>
      </li>
    </ul>
    <p v-if="products.length === 0" class="empty">No products match.</p>
  </section>
</template>

<style scoped>
.catalog {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--avc-space-2);
}

.field {
  inline-size: 13rem;
  max-inline-size: 100%;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(14rem, 100%), 1fr));
  gap: var(--avc-space-4);
  margin: 0;
  padding: 0;
  list-style: none;

  & > li {
    display: grid;
  }
}

.product {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
  block-size: 100%;
}

.art {
  display: grid;
  place-items: center;
  margin: 0;
  aspect-ratio: 4 / 3;
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-subtle);
  font-size: 3rem;
}

.meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-2);
  min-block-size: 1.5rem;
}

.category,
.in-cart {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.name {
  margin: 0;
  font-size: var(--avc-text-lg);
  line-height: var(--avc-leading-tight);
}

.price {
  margin: 0;
  font-weight: var(--avc-weight-semibold);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-3);
  margin-block-start: auto;
}

.empty {
  margin: 0;
  padding: var(--avc-space-6);
  color: var(--avc-color-text-muted);
  text-align: center;
}
</style>
