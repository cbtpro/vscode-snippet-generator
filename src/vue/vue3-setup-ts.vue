<script setup lang="ts">
import { NewsType } from '@/constants/news';

export interface INewsTypeSelectProps {
  modelValue: NewsType;
}

const props = withDefaults(defineProps<INewsTypeSelectProps>(), {
  modelValue: NewsType.all,
});
</script>

<template>
  <div class="news-type-select">
    Hello World!
  </div>
</template>

<style lang="less" scoped>
.news-type-select {
  color: green;
}
</style>