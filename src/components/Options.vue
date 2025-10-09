<script setup>
import Option from './Option.vue';
import { OPTION_DATA } from '../utils/constants';
</script>

<template>
  <Teleport to="body">
    <div id="editor-panel" class="options">
      <Option v-for="option in OPTION_DATA" class="option" :key="option.id" :option="option" />
    </div>
  </Teleport>
</template>

<style scoped>
.options {
  background-color: #ffffff;
  border-radius: 0.5rem;
  bottom: 0;
  box-shadow: 0 0 0.75rem 0 #cccccc;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1rem;
  left: 50%;
  max-height: 100dvh;
  max-width: 60rem;
  overflow-y: auto;
  padding: 1rem 1rem 4rem 1rem;
  position: fixed;
  transform: translatex(-50%);
  width: 100dvw;
}
</style>
