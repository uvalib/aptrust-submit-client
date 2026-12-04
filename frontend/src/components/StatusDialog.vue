<template>
   <UModal v-model:open="isOpen" :modal="true" :dismissible="false" :close="true" title="Submission Status History">
      <UButton @click="isOpen = true" size="xs" color="secondary" label="History" icon="i-lucide-history"/>
      <template #body>
         <UTable :data="submission.detail.status" :columns="columns" virtualize sticky class="max-h-100">
            <template #createdAt-cell="{ row }">
               {{ $formatDateTime(row.original.createdAt) }}
            </template>
            <template #status-cell="{ row }">
               <span class="capitalize">{{ row.original.status.replace("-", " ") }}</span>
            </template>
         </UTable>
      </template>
   </UModal>
</template>

<script setup>
import { ref } from 'vue'
import { useSubmissionsStore } from "@/stores/submissions"

const submission = useSubmissionsStore()
const isOpen = ref(false)

const columns = [
   { accessorKey: 'createdAt', header: 'Timestamp', meta: { class: { th: 'w-[180px]!', td: 'w-[180px]!' } } }, 
   { accessorKey: 'status', header: 'Status'}
]
</script>

<style lang="scss" scoped>
</style>
