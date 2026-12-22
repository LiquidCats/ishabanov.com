<script setup lang="ts">
import { posts } from "@/data/posts";
import PostCard from "@/components/molecules/PostCard.vue";

const description =
  "Essays by Ilya Shabanov on backend architecture, performance, security, and working in software.";

useSeoMeta({
  title: "Writing",
  description,
  ogTitle: "Writing — Ilya Shabanov",
  ogDescription: description,
});

const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))].map(
  (year) => ({ year, posts: posts.filter((p) => p.date.startsWith(year)) }),
);
</script>

<template>
  <div class="frame pt-14 md:pt-24">
    <h1 class="text-display font-medium">Writing</h1>
    <p
      class="mt-6 mb-20 max-w-[34rem] text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed"
    >
      Notes on backend architecture, performance, and security, and on what a
      career in software is like from the inside.
    </p>
    <section
      v-for="group in years"
      :key="group.year"
      :aria-labelledby="`y${group.year}`"
      class="section"
    >
      <div class="md:col-span-3">
        <h2
          :id="`y${group.year}`"
          class="text-xl font-medium tracking-tight tabular-nums md:sticky md:top-20"
        >
          {{ group.year }}
        </h2>
      </div>
      <ul>
        <PostCard v-for="post in group.posts" :key="post.slug" :item="post" />
      </ul>
    </section>
  </div>
</template>
