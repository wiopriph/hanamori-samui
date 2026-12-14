<template>
  <div
    class="divider"
    aria-hidden="true"
  >
    <span class="line" />

    <SakuraMark class="mark" />

    <span class="line" />
  </div>
</template>

<style scoped>
/* Sits on the seam between two sections: hairlines with the sakura mark in the middle. */
.divider {
  display: flex;
  align-items: center;
  gap: 20px;
  height: 0;
  padding-inline: var(--pad);
}

.line {
  flex: 1;
  height: 1px;
  background: var(--line-strong);
}

.mark {
  flex: none;
  width: 26px;
  height: 26px;
}
</style>
