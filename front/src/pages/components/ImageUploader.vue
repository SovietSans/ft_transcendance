
<script setup>
import { ref, onBeforeUnmount } from 'vue'

const emit = defineEmits(['image-selected'])

const fileInput = ref(null)
const preview = ref(null)
const isDragging = ref(false)
const selectedFile = ref(null)

const selectFile = (file) => {
	if (!file) return

	// Vérification du format
	if (!file.type.startsWith('image/')) {
		alert('Veuillez sélectionner une image.')
		return
	}

	// Vérification de la taille (5 Mo maximum)
	if (file.size > 5 * 1024 * 1024) {
		alert('L’image ne doit pas dépasser 5 Mo.')
		return
	}

	// Nettoyage de l'ancien aperçu
	if (preview.value) {
		URL.revokeObjectURL(preview.value)
	}

	selectedFile.value = file
	preview.value = URL.createObjectURL(file)

	// Transmission du fichier au composant parent
	emit('image-selected', file)
}

const handleDrop = (event) => {
	isDragging.value = false
	selectFile(event.dataTransfer.files[0])
}

const handleFileInput = (event) => {
	selectFile(event.target.files[0])
}

const removeImage = () => {
	if (preview.value) {
		URL.revokeObjectURL(preview.value)
	}

	preview.value = null
	selectedFile.value = null

	if (fileInput.value) {
		fileInput.value.value = ''
	}

	emit('image-selected', null)
}

onBeforeUnmount(() => {
	if (preview.value) {
		URL.revokeObjectURL(preview.value)
	}
})
</script>

<template>
	<div class="upload-zone"
		 :class="{ dragging: isDragging, 'has-image': preview }"
		 @dragover.prevent="isDragging = true"
		 @dragleave.prevent="isDragging = false"
		 @drop.prevent="handleDrop"
		 @click="fileInput.click()">
		<input ref="fileInput"
			   type="file"
			   accept="image/*"
			   hidden
			   @change="handleFileInput"/>

		<template v-if="preview">
			<img :src="preview" alt="Aperçu de l'image" class="preview" />
			<p>{{ selectedFile.name }}</p>

			<button type="button" @click.stop="removeImage">
				Supprimer l'image
			</button>
		</template>

		<template v-else>
			<div class="upload-content">
				<span class="upload-icon">📁</span>
				<p>Glissez votre image ici</p>
				<span>ou cliquez pour parcourir vos fichiers</span>
				<small>PNG, JPG, WEBP — 5 Mo maximum</small>
			</div>
		</template>
	</div>
</template>

<style scoped>
.upload-zone {
	width: 100%;
	min-height: 220px;
	border: 2px dashed #aaa;
	border-radius: 12px;
	display: flex;
	justify-content: center;
	align-items: center;
	cursor: pointer;
	padding: 20px;
	transition: 0.2s;
	text-align: center;
}

.upload-zone.dragging {
	border-color: #42b883;
	background: #42b88315;
}

.upload-zone:hover {
	border-color: #42b883;
}

.upload-content {
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.upload-icon {
	font-size: 35px;
}

.preview {
	max-width: 180px;
	max-height: 180px;
	object-fit: cover;
	border-radius: 50%;
}

.has-image {
	flex-direction: column;
	gap: 12px;
}
</style>
