<template>
  <div
    class="border1 pdf_block block1 w-[100%] min-w-[230px] h-[200px] border-[2px] border-custom-gray rounded-lg transition-colors dark:border-white max-sm:min-w-[150px]"
    :class="{
      'cursor-pointer dark:hover:bg-custom-gray': type === 'button' && !loading,
      'overflow-hidden': type === 'image',
      'animate-pulse bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600': loading
    }"
    @click="!loading && type === 'button' && openDocument()"
  >
    <!-- Скелетон -->
    <template v-if="loading">
      <div class="flex flex-col justify-between h-full p-4">
        <div class="h-6 bg-gray-300 rounded w-12 dark:bg-gray-600"></div>
        <div class="h-8 bg-gray-300 rounded w-3/4 dark:bg-gray-600"></div>
      </div>
    </template>

    <!-- Режим: изображение -->
    <template v-else-if="type === 'image'">
      <img 
        :src="imageSrc" 
        alt="Decorative"
        class="w-full h-full object-cover"
      />
    </template>

    <!-- Режим: кнопка -->
    <template v-else>
      <div class="flex flex-col justify-between h-full">
        <div class="up flex flex-row justify-between">
          <div class="subtitle2 font-medium text-custom-gray mt-2 ml-2 dark:text-white">
            {{ formattedId }}
          </div>
        </div>
        <div class="subtitle2 font-semibold mb-2 ml-2 text-custom-gray dark:text-white">
          {{ infforstudents }}
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'button',  
  },
  id: {
    type: Number,
    required: false,
  },
  infforstudents: {
    type: String,
    required: false,
  },
  fileUrl: {
    type: String,
    required: false,
  },
  imageSrc: {
    type: String,
    required: false,
  },
  loading: { 
    type: Boolean,
    default: false,
  },
});

const formattedId = props.id !== undefined ? String(props.id + 1).padStart(2, "0") : "";

const openDocument = () => {
  if (props.fileUrl) {
    window.location.href = props.fileUrl;
  }
};
</script>