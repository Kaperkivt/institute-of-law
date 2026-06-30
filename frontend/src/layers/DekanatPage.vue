<script setup>
import ContentDekanat from "@/components/dekanat/ContentDekanat.vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Header />

    <ContentDekanat class="flex-1"></ContentDekanat>
    <Footer></Footer>
  </div>
</template>
