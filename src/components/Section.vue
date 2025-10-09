<script setup>
defineProps({
  bodyCopy: {
    required: true,
    type: String,
  },
  buttonCopy: {
    default: undefined,
    type: String,
  },
  headingCopy: {
    required: true,
    type: String,
  },
  headingElement: {
    required: true,
    type: String,
    validator: (val) => ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(val),
  },
  isOneColumn: {
    default: true,
    type: Boolean,
  },
  linkCopy: {
    default: undefined,
    type: String,
  },
  linkTo: {
    default: undefined,
    type: String,
  },
});
</script>

<template>
  <section class="section">
    <component :is="headingElement" class="section__heading">{{ headingCopy }}</component>
    <div class="section__body" :class="{ 'section__body--column': isOneColumn }">
      <p>{{ bodyCopy }}</p>
      <a v-if="linkCopy" :href="linkTo">{{ linkCopy }}</a>
      <button v-else-if="buttonCopy">{{ buttonCopy }}</button>
      <img v-else src="https://picsum.photos/300/400" alt="" />
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: 1rem 0;
}

.section__heading {
  padding-bottom: 0.5rem;
}

.section__body {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

img {
  max-height: 25rem;
  object-fit: cover;
}

@media (min-width: 48rem) {
  .section__body {
    align-items: flex-start;
    flex-direction: row;
  }

  .section__body--column {
    align-items: center;
    flex-direction: column;
  }
}
</style>
