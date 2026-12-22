<script setup lang="ts">
import Hero from "@/components/organisms/Hero.vue";
import About from "@/components/organisms/About.vue";
import Experience from "@/components/organisms/Experience.vue";
import Projects from "@/components/organisms/Projects.vue";
import Principles from "@/components/organisms/Principles.vue";
import Writing from "@/components/organisms/Writing.vue";
import Contact from "@/components/organisms/Contact.vue";
import { siteUrl, socials } from "@/store/static";

const description =
  "Ilya Shabanov is a Senior Backend Engineer working on distributed systems, blockchain infrastructure, and security, mostly in Go.";

useSeoMeta({
  description,
  ogTitle: "Ilya Shabanov — Senior Backend Engineer",
  ogDescription: description,
});

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Ilya Shabanov",
        jobTitle: "Senior Backend Engineer",
        url: siteUrl,
        sameAs: socials.map((item) => item.link),
      }),
    },
  ],
});
</script>

<template>
  <div>
    <Hero />
    <About />
    <Experience />
    <Projects />
    <Principles />
    <Writing />
    <Contact />
  </div>
</template>
