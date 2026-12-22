<script setup lang="ts">
import { menu, socials } from "@/store/static";
</script>

<template>
  <footer class="border-t">
    <div
      class="frame flex flex-col gap-6 py-8 text-sm text-muted-foreground md:flex-row md:justify-between"
    >
      <p>&copy; {{ new Date().getFullYear() }} Ilya Shabanov</p>
      <nav aria-label="Footer">
        <ul class="flex flex-wrap gap-x-6 gap-y-3">
          <li v-for="item in menu" :key="item.text">
            <NuxtLink
              :to="item.link"
              class="inline-block py-0.5 transition-colors hover:text-foreground"
              >{{ item.text }}</NuxtLink
            >
          </li>
        </ul>
      </nav>
      <ul class="flex flex-wrap gap-x-6 gap-y-3">
        <li v-for="item in socials" :key="item.text">
          <a
            :href="item.link"
            rel="me noopener"
            class="inline-block py-0.5 transition-colors hover:text-foreground"
            >{{ item.text }}</a
          >
        </li>
      </ul>
    </div>
  </footer>
</template>
