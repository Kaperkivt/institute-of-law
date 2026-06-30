<script setup>
import { ref } from 'vue';
import Preloader from './components/Preloader.vue';

const showPreloader = ref(true);

const handlePreloaderFinished = () => {
  showPreloader.value = false;
};
</script>

<template>
  <div class="bg-aliceblue">
    <Preloader v-if="showPreloader" @finished="handlePreloaderFinished" />
    <router-view />
  </div>
</template>