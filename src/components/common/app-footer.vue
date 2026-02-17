<template>
    <footer>
        <div class="footer-content">
            <div class="footer-left">
                <div class="footer-brand">
                    <i class="pi pi-bolt"></i>
                    <span>Mealory</span>
                </div>
                <p>© {{ getYear() }} Mealory. Всі права захищено.</p>
            </div>
            <div class="footer-right">
                <div class="footer-links">
                    <a href="#" class="footer-link">
                        <i class="pi pi-question-circle"></i>
                        <span>Допомога</span>
                    </a>
                    <a href="#" class="footer-link">
                        <i class="pi pi-shield"></i>
                        <span>Конфіденційність</span>
                    </a>
                    <a href="#" class="footer-link">
                        <i class="pi pi-file-text"></i>
                        <span>Умови використання</span>
                    </a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
const getYear = () => new Date().getFullYear();
</script>

<style scoped>
footer {
    border-top: 1px solid var(--border-color);
    background: var(--bg-secondary);
    color: var(--text-secondary);
    margin-top: auto;
}

.footer-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 2rem;
    max-width: 100%;
}

.footer-left {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.footer-brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    color: var(--text-primary);
    font-size: 1rem;
}

.footer-brand i {
    color: var(--primary-500);
    font-size: 1.125rem;
}

.footer-left p {
    margin: 0;
    font-size: 0.875rem;
}

.footer-right {
    display: flex;
    align-items: center;
}

.footer-links {
    display: flex;
    gap: 1.5rem;
}

.footer-link {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    color: var(--text-secondary);
    text-decoration: none;
    font-size: 0.875rem;
    transition: all 0.2s ease;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
}

.footer-link:hover {
    color: var(--primary-600);
    background: var(--bg-primary);
}

.footer-link i {
    font-size: 0.875rem;
}

@media (max-width: 768px) {
    .footer-content {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
    }
    
    .footer-links {
        gap: 1rem;
    }
}
</style>