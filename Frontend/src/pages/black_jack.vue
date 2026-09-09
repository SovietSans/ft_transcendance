<script setup>
import Side_nav from '@/pages/components/Side_nav.vue'
import Side_nav_game from '@/pages/black_jack-comp/Side_nav_bj.vue'

</script>

<template>
	<Side_nav/>
	<Side_nav_game/>

	<main class="content">
		<h1>This is the page of the Black Jack, look how beautyfull it is</h1>
	</main>
</template>

<style scoped>
main.content {
    margin-left: 115px;
    margin-right: 115px;
	text-align: center;
}
</style>