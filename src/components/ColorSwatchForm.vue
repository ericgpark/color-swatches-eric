<template>
  <form class="color-swatch-form" @submit.prevent="handleSubmitHsl">
    <div class="color-swatch-form__input">
      <label class="color-swatch-form__input-label" for="saturation">
        Saturation:
      </label>
      <input
        id="saturation"
        class="color-swatch-form__input-field"
        type="number"
        step="1"
        v-model="saturation"
        @input="validateInput"
      />
    </div>

    <div class="color-swatch-form__input">
      <label class="color-swatch-form__input-label" for="lightness">
        Lightness:
      </label>
      <input
        id="lightness"
        class="color-swatch-form__input-field"
        type="number"
        step="1"
        v-model="lightness"
        @input="validateInput"
      />
    </div>

    <span v-if="errorMsg" class="color-swatch-form__validation-error">{{ errorMsg }}</span>

    <div class="color-swatch-form__submit-wrapper">
      <button type="submit" :disabled="submitDisabled">
        Add Color Swatch
      </button>
      <span v-if="loading" class="color-swatch-form__loader"></span>
    </div>

  </form>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Ref } from 'vue';

const emit = defineEmits(['submit-hsl']);

const props = defineProps({
  loading: {
    type: Boolean,
    required: true,
  },
});

const saturation: Ref<number> = ref(0);
const lightness: Ref<number> = ref(0);

const errorMsg: Ref<string> = ref('');

const submitDisabled = computed(() => {
  return props.loading || !!errorMsg.value;
});

const validateInput = () => { // Validate input while typing
  if ((!saturation.value && saturation.value !== 0) ||
      (!lightness.value && lightness.value !== 0)) {
    errorMsg.value = 'Saturation and Lightness are required.';
    return;
  }
  if (saturation.value < 0 || saturation.value > 100 || lightness.value < 0 || lightness.value > 100) {
    errorMsg.value = 'Saturation and Lightness values must be a number between 0 and 100.';
    return;
  }
  errorMsg.value = '';
};

const handleSubmitHsl = () => {
  emit('submit-hsl', {
    saturation: saturation.value,
    lightness: lightness.value,
  });
};

</script>

<style scoped>
.color-swatch-form {
  width: 150px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-sm);
}

.color-swatch-form__input {
  display: flex;
  justify-content: space-between;
}

.color-swatch-form__input-label {
  margin-right: var(--spacing-xs);
}

.color-swatch-form__input-field {
  width: 45%;
}

.color-swatch-form__validation-error {
  color: red;
  text-align: left;
}

.color-swatch-form__submit-wrapper {
  width: 100%;
  display: flex;
  justify-content: space-between;
}

.color-swatch-form__loader {
  width: 20px;
  height: 20px;
  border: 3px solid #333;
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  box-sizing: border-box;
  animation: rotation 1s linear infinite;
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
