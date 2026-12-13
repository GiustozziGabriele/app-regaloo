<script setup>
    import { computed } from 'vue';
    import { getHostname } from '@/lib/utils';
    import { useModalStore } from '@/stores/modalStore';
    import Image from '@/components/UI components/Image.vue';
    import statusBadge from '@/components/micro components/statusBadge.vue';

    const modal = useModalStore()
    
    defineEmits(['edit', 'delete'])
    const props = defineProps({
        item: {
            type: Object,
            required: true
        }
    })

    const tag = computed(() => props.item.item_id?.url ? 'a' : 'span')
</script>

<template>
  <div class="base-card">
    <div class="card__img">
        <Image :src="item.item_id?.image_url" :size="'full'"/>

        <statusBadge :status="item?.status" class="card__badge"/>

        <div class="card__actions">
            <button class="icon-btn" title="Modifica" @click="modal.open('editItem', item)">
                <i class="fi fi-rr-file-edit"></i>
            </button>
            <button class="icon-btn icon-btn--danger" title="Elimina" @click="$emit('delete', item)">
                <i class="fi fi-sr-trash"></i>
            </button>
        </div>
    </div>

    <div class="card__body">
      <component
        :is="tag"
        :href="item.item_id?.url || undefined"
        target="_blank"
        class="card__title"
      >
        {{ item.item_id?.title || 'Titolo prodotto' }}
      </component>

      <p class="card__meta">{{ getHostname(item.item_id?.url) ?? '—' }}</p>

      <div class="card__footer">
        <span class="card__price">{{ item.item_id?.price }} €</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
    .card__img {
        position: relative;
        background: #f5f4f0;
        aspect-ratio: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }
    .card__img img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        padding: 16px;
    }
    .card__badge { position: absolute; top: 8px; left: 8px; }
    .card__actions { position: absolute; top: 8px; right: 8px; display: flex; flex-direction: column; gap: 4px; }

    .card__body { padding: 12px; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }

    .card__title {
        font-size: 13px;
        font-weight: 500;
        color: #1a1a1a;
        text-decoration: none;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        line-clamp: 2; 
        line-height: 1.45;
        height: calc(1.45em * 2); /* ← fisso, non min-height */
    }
    .card__meta { font-size: 11px; color: #888780; }

    .card__footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: auto;
        padding-top: 10px;
        border-top: 0.5px solid rgba(0,0,0,0.08);
    }
    .card__price { font-size: 15px; font-weight: 500; }

    /* MOBILE */
@media (max-width: 640px) {
    .base-card {
        border-radius: 8px;
        min-width: 0;
    }

    .card__img {
        aspect-ratio: 1;
    }

    .card__img img {
        padding: 8px;
    }

    .card__badge {
        top: 5px;
        left: 5px;
        font-size: 10px;
    }

    .card__actions {
        top: 5px;
        right: 5px;
        gap: 3px;
    }

    .card__body {
        padding: 8px;
    }

    .card__title {
        font-size: 11px;
        line-height: 1.35;
        height: calc(1.35em * 2);
    }

    .card__meta {
        font-size: 9px;
        margin-top: 3px;
    }

    .card__footer {
        padding-top: 7px;
        margin-top: 7px;
    }

    .card__price {
        font-size: 13px;
    }
}
</style>

