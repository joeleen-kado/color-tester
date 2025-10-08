<script setup>
import Option from './Option.vue';
import { OPTION_DATA } from '../utils/constants';
</script>

<template>
  <aside class="options">
    <Option v-for="option in OPTION_DATA" class="option" :key="option.id" :option="option" />
  </aside>
</template>

<style scoped>
.options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1rem;
  padding-top: 1rem;
}
</style>
