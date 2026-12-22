<script setup lang="ts">
import { posts } from "@/data/posts";
import { formatDate } from "@/lib/date";
import { siteUrl } from "@/store/static";

const props = defineProps<{ slug: string }>();

const index = posts.findIndex((item) => item.slug === props.slug);
const post = posts[index];
if (!post) {
  throw createError({ statusCode: 404, message: `Unknown post: ${props.slug}` });
}
const next = posts[index + 1] ?? posts[0]!;

const tags = post.tags.map((tag) => tag.replace(/^#/, "").replaceAll("-", " "));
const summary =
  post.description.length > 160
    ? post.description.slice(0, 157).replace(/\s+\S*$/, "") + "…"
    : post.description;

useSeoMeta({
  title: post.title,
  description: summary,
  ogTitle: post.title,
  ogDescription: summary,
  ogType: "article",
  articlePublishedTime: post.date,
  ...(post.image && {
    ogImage: siteUrl + post.image,
    twitterCard: "summary_large_image" as const,
  }),
});

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: summary,
        datePublished: post.date,
        image: post.image && siteUrl + post.image,
        author: { "@type": "Person", name: "Ilya Shabanov", url: siteUrl },
      }),
    },
  ],
});
</script>

<template>
  <article class="frame pt-10 md:pt-16">
    <header class="grid gap-x-8 gap-y-8 pb-12 md:grid-cols-12 md:pb-16">
      <p class="md:col-span-3">
        <NuxtLink class="link" to="/blog">All writing</NuxtLink>
      </p>
      <h1 class="text-title font-medium text-balance md:col-span-9">
        {{ post.title }}
      </h1>
    </header>

    <div class="section">
      <div class="md:col-span-3">
        <dl class="meta flex flex-wrap gap-x-8 gap-y-4 md:sticky md:top-20 md:flex-col">
          <div>
            <dt class="sr-only">Published</dt>
            <dd>
              <time :datetime="post.date">{{ formatDate(post.date) }}</time>
            </dd>
          </div>
          <div>
            <dt class="sr-only">Topic</dt>
            <dd>{{ post.topic }}</dd>
          </div>
          <div v-if="post.readingTime">
            <dt class="sr-only">Reading time</dt>
            <dd>{{ post.readingTime }} read</dd>
          </div>
          <div class="w-full md:mt-4 md:border-t md:pt-4">
            <dt class="sr-only">Tags</dt>
            <dd>{{ tags.join(", ") }}</dd>
          </div>
        </dl>
      </div>

      <div>
        <NuxtImg
          v-if="post.image"
          :src="post.image"
          alt=""
          width="1792"
          height="1024"
          fetchpriority="high"
          class="mb-12 aspect-7/4 h-auto w-full max-w-[56rem] object-cover"
        />
        <div class="prose"><slot /></div>
        <p class="mt-20 max-w-[42.5rem] border-t pt-6">
          <span class="meta block">Next article</span>
          <NuxtLink
            class="mt-2 inline-block text-xl font-medium tracking-tight transition-colors hover:text-accent"
            :to="`/blog/${next.slug}`"
            >{{ next.title }}</NuxtLink
          >
        </p>
      </div>
    </div>
  </article>
</template>
