<script setup>
import Header from '@/components/Header.vue'
import Side_nav from '@/components/Side_nav.vue'
import Section1 from '@/components/First_games.vue'
import Section2 from '@/components/Second_games.vue'
</script>

<template>
<body>
    <Side_nav/>

    <main class="content">
        <Header/>
        <div class="first_games">
            <Section1/>
        </div>
        <div class="second_games">
            <Section2/>
        </div>
    </main>

</body>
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
