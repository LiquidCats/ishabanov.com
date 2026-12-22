<script setup lang="ts">
import MerkleTree from "@/components/molecules/MerkleTree.vue";
import { email, socials } from "@/store/static";
</script>

<template>
  <section
    class="frame grid gap-x-8 gap-y-16 pt-14 pb-20 md:pt-20 lg:grid-cols-12 lg:pt-24 lg:pb-32"
  >
    <div class="flex flex-col lg:col-span-7">
      <h1>
        <span class="block text-lg font-medium tracking-tight">Ilya Shabanov<span class="sr-only">: </span></span>
        <span class="mt-6 block text-display font-medium text-balance"
          >Engineering reliable systems for a complex world.</span
        >
      </h1>
      <p
        class="mt-8 max-w-[34rem] text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed"
      >
        Senior Backend Engineer working at the intersection of distributed
        systems, blockchain infrastructure, and security.
      </p>
      <ul class="mt-10 flex flex-wrap gap-x-7 gap-y-3 lg:mt-auto lg:pt-10">
        <li v-for="item in socials.slice(0, 2)" :key="item.text">
          <a class="link" rel="me noopener" :href="item.link">{{ item.text }}</a>
        </li>
        <li><a class="link" :href="`mailto:${email}`">Email</a></li>
      </ul>
    </div>

    <MerkleTree class="lg:col-span-5" />
  </section>
</template>
