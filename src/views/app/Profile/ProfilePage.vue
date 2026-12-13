<script setup>
    import { onMounted } from 'vue';
    import { useProfileStore } from './stores/profileStore';

    const profileStore = useProfileStore()


    onMounted(async() => {
        await profileStore.fetchProfile()
    })
</script>

<template>
    <h5 v-if="profileStore.profile">{{ profileStore.profile.name }} {{ profileStore.profile.surname }} - {{ profileStore.profile.email }}</h5>
</template>