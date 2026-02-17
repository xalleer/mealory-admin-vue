<template>
    <div class="auth-layout">
        <slot />
    </div>
</template>

<style scoped>
.auth-layout {
    min-height: 100vh;
    background: linear-gradient(
        160deg,
        #0f1c17 0%,
        #16241e 40%,
        #0c1512 100%
    );
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>
