<script setup lang="ts">
// Hanamori logo mark, simplified for small sizes: no petal outline, heavier stamens.
// Full-detail original: public/sakura.svg. Icons are generated from the same drawing.
const petal = 'M0,0 C-30,-28 -64,-70 -54,-110 C-49,-130 -37,-146 -23,-153 L0,-129 L23,-153 C37,-146 49,-130 54,-110 C64,-70 30,-28 0,0 Z';
const angles = [0, 72, 144, 216, 288];
</script>

<template>
  <svg
    aria-hidden="true"
    viewBox="-160 -160 320 320"
  >
    <path
      v-for="a in angles"
      :key="a"
      :d="petal"
      :transform="`rotate(${a})`"
      :fill="a === 72 ? '#E2B8A6' : '#EADCB0'"
    />

    <g
      fill="#3B2A22"
      stroke="#3B2A22"
      stroke-width="7"
      stroke-linecap="round"
    >
      <g
        v-for="a in angles"
        :key="a"
        :transform="`rotate(${a})`"
      >
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-46"
        />

        <circle
          cx="0"
          cy="-46"
          r="8"
          stroke="none"
        />
      </g>
    </g>
  </svg>
</template>
