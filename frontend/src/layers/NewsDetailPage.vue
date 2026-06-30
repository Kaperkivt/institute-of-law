<script setup>
import Header from "@/components/Header.vue";
import NewsDetail from "@/components/news/NewsDetail.vue";
import Footer from "@/components/Footer.vue";
</script>

<template>
  <Header />
  
    <NewsDetail />
    <div class="footer-container relative mt-auto">
      <Footer class="relative z-10" />
    </div>

</template>
