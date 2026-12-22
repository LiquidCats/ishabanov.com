<script setup lang="ts">
import geist from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import geistMono from "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url";
import { siteUrl } from "@/store/static";

const route = useRoute();
const canonical = computed(() => siteUrl + route.path.replace(/(.)\/$/, "$1"));

useHead({
  titleTemplate: (title) =>
    title ? `${title} — Ilya Shabanov` : "Ilya Shabanov — Senior Backend Engineer",
  link: [
    { rel: "canonical", href: canonical },
    ...[geist, geistMono].map((href) => ({
      rel: "preload" as const,
      as: "font" as const,
      type: "font/woff2" as const,
      href,
      crossorigin: "anonymous" as const,
    })),
  ],
});

useSeoMeta({
  ogSiteName: "Ilya Shabanov",
  ogType: "website",
  ogUrl: canonical,
  twitterCard: "summary",
});
</script>

<template>
  <NuxtLoadingIndicator color="var(--accent)" :height="2" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
