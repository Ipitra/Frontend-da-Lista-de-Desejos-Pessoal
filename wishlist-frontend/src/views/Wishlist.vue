<script setup>
import { ref, onMounted } from 'vue'
import { useAxios } from '../composables/useAxios'
import WishlistItem from '../components/WishlistItem.vue'

const { apiClient } = useAxios()

const items = ref([])
const isLoading = ref(true)
const errorMessage = ref('')

async function fetchItems() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const response = await apiClient.get('/wishlist')
    items.value = response.data.items
  } catch (error) {
    errorMessage.value =
      'Não foi possível carregar sua lista de desejos. Verifique se o backend está rodando e tente novamente.'
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchItems)
</script>

<template>
  <div class="page wishlist-page">
    <div class="wishlist-page__header">
      <h1>Minha Lista de Desejos</h1>
      <RouterLink to="/add" class="button button--primary">
        + Adicionar item
      </RouterLink>
    </div>

    <p v-if="isLoading" class="state-message">Carregando sua lista...</p>

    <div v-else-if="errorMessage" class="state-message state-message--error">
      <p>{{ errorMessage }}</p>
      <button type="button" class="button" @click="fetchItems">
        Tentar novamente
      </button>
    </div>

    <p v-else-if="items.length === 0" class="state-message">
      Sua lista está vazia. Adicione o primeiro item que você deseja.
    </p>

    <ul v-else class="wishlist-page__list">
      <li v-for="item in items" :key="item.id">
        <WishlistItem :item="item" />
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
@use '../styles/tokens' as *;

.wishlist-page {
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 32px;
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}
</style>
