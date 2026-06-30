<script setup>
import Header from "../components/Header.vue";
import ContentEvents from "../components/events/ContentEvents.vue";
import Footer from "../components/Footer.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Header class="shrink-0" />

    <ContentEvents class="flex-1 w-full"></ContentEvents>
    <Footer class="shrink-0 " />
  </div>
</template>
