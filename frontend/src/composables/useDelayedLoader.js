import { ref, watch, onBeforeUnmount } from "vue";

export function useDelayedLoader(loadingRef, delay = 600) {
  const show = ref(false);
  let timer = null;
  const clearTimer = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  watch(
    loadingRef,
    (newVal) => {
      clearTimer();

      if (newVal) {
        timer = setTimeout(() => {
          if (loadingRef.value) {
            show.value = true;
          }
        }, delay);
      } else {
        show.value = false;
      }
    },
    { immediate: false },
  );
  onBeforeUnmount(clearTimer);

  return { show };
}
