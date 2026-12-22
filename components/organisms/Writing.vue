<script setup lang="ts">
import { posts } from "@/data/posts";
import PostCard from "@/components/molecules/PostCard.vue";
import SectionHeading from "@/components/molecules/SectionHeading.vue";

// The home page leads with engineering; career essays stay in the full index.
const selected = posts.filter((post) => post.topic !== "Career").slice(0, 5);
</script>

<template>
  <section id="writing" class="frame">
    <div class="section">
      <SectionHeading>Writing</SectionHeading>
      <div>
        <ul>
          <PostCard v-for="post in selected" :key="post.slug" :item="post" />
        </ul>
        <p class="border-t pt-7">
          <NuxtLink class="link" to="/blog"
            >All {{ posts.length }} articles</NuxtLink
          >
        </p>
      </div>
    </div>
  </section>
</template>
