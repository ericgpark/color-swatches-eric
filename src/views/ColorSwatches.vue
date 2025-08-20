<template>
  <section class="color-swatches">
    <color-swatch-form :loading="loading" @submit-hsl="handleFetchColors" />

    <div class="color-swatches__list">
      <color-swatch
        v-for="color in colors"
        class="color-swatches__swatch"
        :key="color?.name ?? ''"
        :color="color"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue';
import type { Ref } from 'vue';
import type { Color, ColorCache } from '../types/index';
import ColorSwatchForm from '../components/ColorSwatchForm.vue';
import ColorSwatch from '../components/ColorSwatch.vue';
import ColorApi from '../api/Color';
import pLimit from 'p-limit';

// Fetch each and every degree of hue
const hues: number[] = [...Array(359).keys()];

const colors: Ref<Color[]> = ref([]);
const loading: Ref<boolean> = ref(false);

const handleFetchColors = async (sl: {
  saturation: number;
  lightness: number;
}): Promise<void> => {
  // Toggle on the loading state and disable submits until fetch is complete
  loading.value = true;
  colors.value = [];

  // Make no more than five requests at a time
  const limit = pLimit(5);
  const uniqueColors: ColorCache = {};

  const tasks = hues.map((hue) =>
    limit(async () => {
      const color = await ColorApi.getColor({
        hue,
        saturation: sl.saturation,
        lightness: sl.lightness,
      });
      // Push to colors.value if unique
      if (!uniqueColors[color.name]) {
        uniqueColors[color.name] = color;
        // Push incrementally for live rendering
        colors.value.push(color);
        await nextTick();
      }
      return color;
    })
  );

  await Promise.all(tasks);
  // Replace with final unique array (in case of any race conditions)
  colors.value = Object.values(uniqueColors);
  loading.value = false;
};
</script>

<style scoped>
.color-swatches {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.color-swatches__list {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--spacing-lg);
}
</style>
