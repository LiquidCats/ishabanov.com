<script setup lang="ts">
import AppHeader from "@/components/organisms/AppHeader.vue";
import AppFooter from "@/components/organisms/AppFooter.vue";
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#content"
      class="sr-only z-50 bg-background px-4 py-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >Skip to content</a
    >
    <AppHeader />
    <main id="content" tabindex="-1" class="flex-1 outline-none">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
