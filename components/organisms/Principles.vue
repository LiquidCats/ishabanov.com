<script setup lang="ts">
import SectionHeading from "@/components/molecules/SectionHeading.vue";

// Each principle links to the essay it comes from.
const principles = [
  {
    title: "Simplicity before abstraction",
    text: "Microservices are not a default. Add a boundary when the problem asks for one.",
    slug: "my-journey-beyond-the-hype-of-microservices",
    essay: "Beyond the hype of microservices",
  },
  {
    title: "Reliability is a design constraint",
    text: "Design and test against the real data volume. Production is a bad place to learn it.",
    slug: "unusual-yet-effective-optimizations",
    essay: "Unusual yet effective optimizations",
  },
  {
    title: "Security by design",
    text: "Assume a dependency can turn on you. Ship minimal images, strict permissions, and immutable artifacts.",
    slug: "you-will-never-be-fully-secured-with-php",
    essay: "You will never be fully secured with PHP",
  },
  {
    title: "Explicit trade-offs",
    text: "No architecture fits every project. Choose for the problem, the team, and the budget, and say what it costs.",
    slug: "how-to-choose-the-right-backend-architecture",
    essay: "Choosing the right backend architecture",
  },
  {
    title: "Share what you learn",
    text: "Code that documents itself, and notes for whoever comes next.",
    slug: "entering-it-(part-2)-best-learning-resources",
    essay: "Best learning resources",
  },
];
</script>

<template>
  <section id="principles" class="frame">
    <div class="section">
      <SectionHeading>Principles</SectionHeading>
      <ol>
        <li
          v-for="(item, i) in principles"
          :key="item.slug"
          class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-t py-6 first:border-t-0 first:pt-0 lg:grid-cols-9 lg:gap-x-8"
        >
          <span class="meta pt-1" aria-hidden="true">{{ i + 1 }}</span>
          <h3 class="text-xl font-medium tracking-tight lg:col-span-3">
            {{ item.title }}
          </h3>
          <div class="col-start-2 max-w-[34rem] lg:col-span-5 lg:col-start-5">
            <p class="leading-relaxed text-muted-foreground">{{ item.text }}</p>
            <NuxtLink class="link mt-3 inline-block text-sm" :to="`/blog/${item.slug}`">{{
              item.essay
            }}</NuxtLink>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
