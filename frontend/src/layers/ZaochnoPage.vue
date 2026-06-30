<script setup>
import Header from "@/components/Header.vue";
import ContentZaochno from "@/components/students/ContentZaochno.vue";
import Footer from "@/components/Footer.vue";
</script>
<template>
  <Header />
  <ContentZaochno />

  <div class="footer-container relative">
    <img
      src="@/assets/img/statika/femida.png"
      class="absolute bottom-32 right-0 w-[500px] z-0 col-white_black:hidden col-black_white:hidden dark:hidden max-sm:w-[200px] max-sm:bottom-48 dark:hidden"
    />
    <Footer class="relative z-10" />
  </div>
</template>
