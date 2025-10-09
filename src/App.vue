<script setup>
import { computed, ref } from 'vue';
import Header from './components/Header.vue';
import Options from './components/Options.vue';
import Section from './components/Section.vue';
import { SECTION_DATA } from './utils/constants';
import { useColorStore } from './stores/colors';

const colorStore = useColorStore();

const actionCopy = computed(() => (showEditor.value ? 'Hide editor' : 'Show editor'));

const showEditor = ref(false);

const handleToggleEditor = () => (showEditor.value = !showEditor.value);
</script>

<template>
  <main>
    <Header />
    <article>
      <Section
        v-for="section in SECTION_DATA"
        :key="section.id"
        :body-copy="section.bodyCopy"
        :button-copy="section.buttonCopy"
        :heading-copy="section.headingCopy"
        :heading-element="section.headingElement"
        :is-one-column="section.isOneColumn"
        :linkCopy="section.linkCopy"
        :linkTo="section.linkTo"
      />
      <Options v-if="showEditor" />
      <button
        class="editor-btn"
        aria-controls="editor-panel"
        :aria-expanded="showEditor"
        @click="handleToggleEditor"
      >
        {{ actionCopy }}
      </button>
    </article>
  </main>
</template>

<style>
* {
  box-sizing: border-box;
}

body,
#app {
  font-family: Arial, Helvetica, sans-serif;
  margin: 0;
}

main {
  background-color: v-bind('colorStore.colors.background');
  min-height: 100dvh;
  padding-bottom: 4rem;
}

header {
  background-color: v-bind('colorStore.colors.headerBackground');
}

header a {
  color: v-bind('colorStore.colors.headerText');
  text-decoration: none;
}

header p {
  color: v-bind('colorStore.colors.headerText');
}

h1,
h2,
h3,
h4,
h5,
h6 {
  color: v-bind('colorStore.colors.headings');
  margin: 0;
}

h1 {
  font-size: 2.25rem;
}

h2 {
  font-size: 1.75rem;
}

p {
  color: v-bind('colorStore.colors.body');
  font-size: 1.25rem;
  line-height: 1.3;
  margin: 0;
}

a {
  color: v-bind('colorStore.colors.links');
  font-weight: 700;
}

button {
  background-color: v-bind('colorStore.colors.buttonBackground');
  border: 0.0625rem solid v-bind('colorStore.colors.buttonBackground');
  border-radius: 0.25rem;
  color: v-bind('colorStore.colors.buttonText');
  cursor: pointer;
  font-size: 1.25rem;
  font-weight: 700;
  padding: 0.5rem 1rem;
}

article {
  margin: 0 auto;
  max-width: 90rem;
  padding: 0 1rem;
}

.editor-btn {
  background-color: #cccccc;
  color: #000000;
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
}
</style>
