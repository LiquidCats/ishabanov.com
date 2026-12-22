<script setup lang="ts">
import type { BlogPost } from "@/types/content";
import { formatDate } from "@/lib/date";

withDefaults(defineProps<{ item: BlogPost; level?: "h2" | "h3" }>(), {
  level: "h3",
});
</script>

<template>
  <li
    class="group relative grid gap-x-8 gap-y-3 border-t py-7 first:border-t-0 first:pt-0 lg:grid-cols-9"
  >
    <p class="meta flex flex-wrap gap-x-5 lg:col-span-2 lg:flex-col lg:gap-y-1 lg:pt-1">
      <time :datetime="item.date">{{ formatDate(item.date) }}</time>
      <span>{{ item.topic }}</span>
      <span v-if="item.readingTime">{{ item.readingTime }}</span>
    </p>
    <div class="max-w-[44rem] lg:col-span-7">
      <component
        :is="level"
        class="text-xl font-medium tracking-tight text-balance md:text-2xl"
      >
        <NuxtLink
          :to="`/blog/${item.slug}`"
          class="transition-colors group-hover:text-accent after:absolute after:inset-0"
          >{{ item.title }}</NuxtLink
        >
      </component>
      <p class="mt-2 line-clamp-2 leading-relaxed text-muted-foreground">
        {{ item.description }}
      </p>
    </div>
  </li>
</template>
