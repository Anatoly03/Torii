<template>
    <header ref="headerEl" class="view-header-title">Torii</header>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { platform, type } from '@tauri-apps/plugin-os'

const headerEl = ref<HTMLElement>();
const appWindow = getCurrentWindow();

onMounted(() => {
    const os = platform();
    headerEl.value?.classList.toggle('is-macos', os === 'macos');

    headerEl.value?.addEventListener('mousedown', (e) => {
        console.log(e.target, e.buttons, e.detail);
        if (e.buttons !== 1) return;
        if (e.detail === 2) return appWindow.toggleMaximize(); // Maximize on double click
        return appWindow.startDragging(); // Else start dragging
    });
});
</script>

<style lang="scss" scoped>
.view-header-title {
    display: none;

    &.is-macos {
        padding: 8px;
        border-bottom: 1px solid #ccc;
        display: flex;
        flex-direction: row;
        justify-content: center;
    }
}
</style>
