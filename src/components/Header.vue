<script setup></script>

<template>
  <header>
    <p>Ipsum Inc</p>
    <ul>
      <li>
        <a href="#">Home</a>
      </li>
      <li>
        <a href="#">Products</a>
      </li>
      <li>
        <a href="#">Demos</a>
      </li>
      <li>
        <a href="#">About</a>
      </li>
    </ul>
  </header>
</template>

<style scoped>
header {
  align-items: center;
  box-shadow: 0 0.25rem 0.75rem 0 #cccccc;
  display: flex;
  gap: 2rem;
  padding: 1rem;
}

ul {
  display: flex;
  font-weight: 700;
  gap: 1rem;
  list-style-type: none;
  padding: 0;
}
</style>
