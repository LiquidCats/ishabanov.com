<script setup lang="ts">
import SectionHeading from "@/components/molecules/SectionHeading.vue";
import { email, socials } from "@/store/static";
</script>

<template>
  <section id="contact" class="frame">
    <div class="section">
      <SectionHeading>Contact</SectionHeading>
      <div>
        <p class="max-w-[14em] text-title font-medium text-balance">
          Good engineering starts with a good conversation.
        </p>
        <ul class="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-lg">
          <li>
            <a class="link" :href="`mailto:${email}`">{{ email }}</a>
          </li>
          <li v-for="item in socials" :key="item.text">
            <a class="link" rel="me noopener" :href="item.link">{{
              item.text
            }}</a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
