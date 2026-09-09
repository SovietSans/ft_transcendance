<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Header from '@/pages/Home-comp/Header.vue'
import Section1 from '@/pages/Home-comp/First_games.vue'

</script>

<template>
    <Side_nav/>

    <main class="content">
        <Header/>
        <div>
            <Section1/>
        </div>
    </main>
</template>

<style scoped>
main.content {
    margin-left: 115px;
    margin-right: 10px;
}

div {
    display: flex;
    padding-left: 20px;
    padding-right: 20px;
    padding-bottom: 20px;
    gap: 20px;
}
</style>