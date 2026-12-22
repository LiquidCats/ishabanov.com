<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const notFound = props.error.statusCode === 404;

useHead({
  title: `${notFound ? "Page not found" : "Something went wrong"} — Ilya Shabanov`,
});
</script>

<template>
  <NuxtLayout>
    <div class="frame py-24 md:py-40">
      <p class="meta">{{ error.statusCode }}</p>
      <h1 class="mt-4 text-title font-medium">
        {{ notFound ? "No page at this address." : "Something went wrong." }}
      </h1>
      <p class="mt-6 text-lg text-muted-foreground">
        Go to the <a class="link text-foreground" href="/">home page</a> or
        browse the <a class="link text-foreground" href="/blog">writing</a>.
      </p>
    </div>
  </NuxtLayout>
</template>
