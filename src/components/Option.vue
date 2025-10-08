<script setup>
import { useColorStore } from '../stores/colors';

const colorStore = useColorStore();

defineProps({
  option: {
    required: true,
    type: Object,
  },
});
</script>

<template>
  <div class="option">
    <label :id="option.labelledby">{{ option.label }}</label>
    <input
      :aria-labelledby="option.labelledby"
      type="color"
      :value="colorStore.colors[option.type]"
      @input="colorStore.updateColor(option.type, $event.target.value)"
    />
    <p>or</p>
    <input
      :aria-labelledby="option.labelledby"
      type="text"
      placeholder="#000000"
      :value="colorStore.colors[option.type]"
      @input="colorStore.updateColor(option.type, $event.target.value)"
    />
  </div>
</template>

<style scoped>
.option {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

label {
  font-weight: 700;
  font-size: 1.25rem;
}
</style>
