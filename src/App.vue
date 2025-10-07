<script setup>
import Header from './components/Header.vue';
import Options from './components/Options.vue';
import Section from './components/Section.vue';
import { SECTION_DATA } from './utils/constants';
</script>

<template>
  <main>
    <Header />
    <article>
      <!-- TODO: fly in from bottom of the screen? -->
      <Options />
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
    </article>
  </main>
</template>

<style scoped>
article {
  margin: 0 auto;
  max-width: 90rem;
  padding: 0 1rem;
}
</style>
