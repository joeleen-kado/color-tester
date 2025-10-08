import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useColorStore = defineStore('color', () => {
  const colors = ref({
    background: '#ffffff',
    body: '#000000',
    buttonBackground: '#cccccc',
    buttonText: '#000000',
    headerBackground: '#ffffff',
    headerText: '#000000',
    headings: '#000000',
    links: '#0000ee',
  });

  const resetColors = () =>
    (colors.value = {
      background: '#ffffff',
      body: '#000000',
      buttonBackground: '#cccccc',
      buttonText: '#000000',
      headerBackground: '#ffffff',
      headerText: '#000000',
      headings: '#000000',
      links: '#0000ee',
    });

  const updateColor = (type, value) => (colors.value[type] = value);

  return { colors, resetColors, updateColor };
});
