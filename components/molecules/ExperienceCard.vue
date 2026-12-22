<script setup lang="ts">
import type { Experience } from "@/types/content";
import { formatDate } from "@/lib/date";

defineProps<{ item: Experience }>();
</script>

<template>
  <li class="grid gap-x-8 gap-y-5 border-t py-8 first:border-t-0 first:pt-0 md:py-10 lg:grid-cols-9">
    <div class="lg:col-span-3">
      <time class="meta block" :datetime="item.date">{{
        formatDate(item.date)
      }}</time>
      <h3 class="mt-2 text-2xl font-medium tracking-tight">
        <a
          :href="item.site"
          rel="noopener"
          class="transition-colors hover:text-accent"
          >{{ item.title }}</a
        >
      </h3>
      <p v-if="item.role" class="mt-1">{{ item.role }}</p>
      <p class="meta mt-3">{{ item.context.join(", ") }}</p>
    </div>
    <ul class="max-w-[44rem] space-y-3 leading-relaxed lg:col-span-6">
      <li
        v-for="highlight in item.highlights"
        :key="highlight"
        class="text-muted-foreground first:text-lg first:leading-relaxed first:text-foreground"
      >
        {{ highlight }}
      </li>
    </ul>
  </li>
</template>
