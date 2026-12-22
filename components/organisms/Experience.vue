<script setup lang="ts">
import { experiences } from "@/data/experience";
import ExperienceCard from "@/components/molecules/ExperienceCard.vue";
import SectionHeading from "@/components/molecules/SectionHeading.vue";
</script>

<template>
  <section id="experience" class="frame">
    <div class="section">
      <SectionHeading>Experience</SectionHeading>
      <ol>
        <ExperienceCard
          v-for="item in experiences"
          :key="item.title"
          :item="item"
        />
      </ol>
    </div>
  </section>
</template>
