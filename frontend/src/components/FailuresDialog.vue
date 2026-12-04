<template>
   <UModal v-model:open="isOpen" :modal="true" :dismissible="false" :close="true" title="Submission Failures">
      <UButton @click="isOpen = true" size="xs" color="secondary" label="Details"/>
      <template #body>
         <UTable :data="submission.detail.failures" :columns="columns" virtualize sticky class="max-h-100">
            <template #createdAt-cell="{ row }">
               {{ $formatDateTime(row.original.createdAt) }}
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
   { accessorKey: 'failure', header: 'Failure'}
]
</script>

<style lang="scss" scoped>
</style>
