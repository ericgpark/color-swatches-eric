<template>
  <div class="color-swatch">
    <div class="color-swatch__wrapper">
      <div class="color-swatch__square">
      </div>
      <div class="color-swatch__label">
        <p>{{ color?.name }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Color } from '../types/index';

defineProps({
  color: {
    type: Object as () => Color,
    required: true,
  },
});

</script>

<style scoped>
.color-swatch__square {
  aspect-ratio: 1;
  background-color: v-bind('color.hex');
  border-radius: var(--spacing-md);
}

</style>
