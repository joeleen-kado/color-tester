<script setup></script>

<template>
  <aside>
    <!-- TODO: create CONST; add Pinia to track values -->
    <div class="option">
      <label id="background">Background</label>
      <input aria-labelledby="background" type="color" />
      <p>or</p>
      <input aria-labelledby="background" type="text" placeholder="#000000" />
    </div>
    <div class="option">
      <label id="background">Headings</label>
      <input aria-labelledby="background" type="color" />
      <p>or</p>
      <input aria-labelledby="background" type="text" placeholder="#000000" />
    </div>
    <div class="option">
      <label id="background">Body</label>
      <input aria-labelledby="background" type="color" />
      <p>or</p>
      <input aria-labelledby="background" type="text" placeholder="#000000" />
    </div>
    <!-- TODO: link colors, button colors, header colors -->
  </aside>
</template>

<style scoped></style>
