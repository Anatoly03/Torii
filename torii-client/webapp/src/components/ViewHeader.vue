<template>
    <header ref="headerEl" class="view-header">Header</header>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getCurrentWindow } from '@tauri-apps/api/window';

const headerEl = ref<HTMLElement>();
const appWindow = getCurrentWindow();

onMounted(() => {
    headerEl.value?.addEventListener('mousedown', (e) => {
        console.log(e.target, e.buttons, e.detail);
        if (e.buttons !== 1) return;
        if (e.detail === 2) return appWindow.toggleMaximize(); // Maximize on double click
        return appWindow.startDragging(); // Else start dragging
    });
});
</script>

<style lang="scss" scoped>
.view-header {
    padding: 8px;
    border-bottom: 1px solid #ccc;
}
</style>
