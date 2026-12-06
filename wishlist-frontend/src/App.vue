<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <RouterLink to="/" class="app-header__brand">
        <span class="app-header__mark" aria-hidden="true">✦</span>
        <span>Minha Lista de Desejos</span>
      </RouterLink>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style lang="scss">
@use './styles/tokens' as *;

.app-header {
  border-bottom: 1px solid $color-line;
  background: $color-paper-raised;

  &__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: $max-width;
    margin: 0 auto;
    padding: 20px 24px;
    font-family: $font-display;
    font-size: 1.25rem;
    font-weight: 600;
    color: $color-ink;
    text-decoration: none;
  }

  &__mark {
    color: $color-wish;
    font-size: 1.1rem;
  }
}
</style>
