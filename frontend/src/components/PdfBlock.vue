<template>
  <div
    class="border1 pdf_block block1 w-[25%] min-w-[230px] h-[200px] flex flex-col justify-between border-[2px] border-custom-gray rounded-lg cursor-pointer transition-colors dark:border-white dark:hover:bg-custom-gray max-sm:min-w-[150px]"
    @click="openDocument"
  >
    <div class="up flex flex-row justify-between">
      <div
        class="text text-2xl font-medium text-custom-gray left-2 mt-2 ml-2 dark:text-white"
      >
        {{ formattedId }}
      </div>
      <img
        src="@/assets/img/statika/pdf.png"
        class="arrow-icon arrow-norm w-[46px] h-[46px] mt-2 mr-2 dark:hidden"
        alt="pdf "
      />
      <img
        src="@/assets/img/statika/pdf_dark.png"
        class="w-[46px] h-[46px] mt-2 mr-2 hidden dark:block col-white_black:block"
        alt="pdf"
      />

    </div>
    <div
      class="text inf text-2xl font-semibold mb-2 ml-2 text-custom-gray dark:text-white"
    >
      {{ infforstudents }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  id: {
    type: Number,
    required: true,
  },
  infforstudents: {
    type: String,
    required: true,
  },
  fileUrl: {
    type: String,
    required: true,
  },
});
const formattedId = String(props.id + 1).padStart(2, "0");
const openDocument = () => {
  window.open(props.fileUrl, "_blank");
};
</script>
