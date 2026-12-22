<script setup lang="ts">
import SectionHeading from "@/components/molecules/SectionHeading.vue";
import person from "@/assets/images/person.webp";

const domains = [
  {
    name: "Backend & Distributed Systems",
    text: "Services in Go and PHP. Microservice boundaries, domain-driven design, and the trade-offs between them.",
    seen: "DDD at CoinsPaid and iMusician, architecture guidelines at PointPay",
  },
  {
    name: "Blockchain Infrastructure",
    text: "Bitcoin and Ethereum nodes, mempool tracking, fee prediction, P2P integrations, and payment gateways.",
    seen: "Payment gateway at PointPay, address derivation at CoinsPaid",
  },
  {
    name: "Security & Cryptography",
    text: "Clustered address derivation, service authentication, secure communication, and trusted execution environments.",
    seen: "Address derivation at CoinsPaid, permissions at Hemmersbach",
  },
  {
    name: "Platform & Infrastructure",
    text: "Docker Swarm, CI/CD pipelines, zero-downtime rolling updates, and storage and Redis tuning.",
    seen: "Rolling updates at Everli, Docker Swarm at CoinsPaid",
  },
];
</script>

<template>
  <section id="about" class="frame">
    <div class="section">
      <SectionHeading>About</SectionHeading>
      <div>
        <div class="grid gap-x-8 gap-y-10 lg:grid-cols-9">
          <div
            class="max-w-[42rem] space-y-6 text-xl leading-relaxed lg:col-span-6 md:text-2xl md:leading-relaxed"
          >
            <p>
              I build the parts of a system that have to keep working when
              nobody is watching: nodes, queues, payment flows, and the services
              around them.
            </p>
            <p class="text-lg leading-relaxed text-muted-foreground">
              I started in 2013 with CMS plugins and a booking system, then
              moved through permissions engines, a crypto payment gateway, and a
              music analytics product. Today I specialise in blockchain
              infrastructure, working hands-on with Bitcoin and Ethereum nodes,
              mempool tracking, fee prediction models, and secure P2P
              integrations.
            </p>
            <p class="text-lg leading-relaxed text-muted-foreground">
              I care about clean architecture and high performance, and I am
              wary of patterns adopted for their own sake. I have written about
              <NuxtLink
                class="link text-foreground"
                to="/blog/my-journey-beyond-the-hype-of-microservices"
                >moving past microservices hype</NuxtLink
              >
              for that reason.
            </p>
          </div>
          <img
            :src="person"
            alt="Portrait of Ilya Shabanov"
            width="560"
            height="563"
            loading="lazy"
            class="h-auto w-56 grayscale lg:col-span-3 lg:w-full"
          />
        </div>

        <dl class="mt-20 grid gap-x-8 sm:grid-cols-2">
          <div
            v-for="domain in domains"
            :key="domain.name"
            class="rise border-t pt-5 pb-10"
          >
            <dt class="text-lg font-medium tracking-tight">
              {{ domain.name }}
            </dt>
            <dd class="mt-2 max-w-[26rem] leading-relaxed text-muted-foreground">
              {{ domain.text }}
            </dd>
            <dd class="meta mt-4">{{ domain.seen }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
