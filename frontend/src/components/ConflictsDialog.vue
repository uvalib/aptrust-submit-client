<template>
   <UModal v-model:open="isOpen" :modal="true" :fullscreen="true" :dismissible="false" :close="true" title="Submission Conflicts">
      <UButton @click="isOpen = true" size="xs" color="secondary" label="Details"/>
      <template #body>
         <UTable :data="submission.detail.conflicts" :columns="columns" v-model:expanded="expanded" virtualize sticky class="max-h-screen">
            <template #expand-cell  ="{ row }">
               <UButton color='neutral' variant='ghost' icon='i-lucide-chevron-right' aria-label='Expand' 
                  :ui="{ leadingIcon: ['transition-transform',row.getIsExpanded() ? 'rotate-90' : '']}"
                  @click="row.toggleExpanded()"/>
            </template>
            <template #expanded="{ row }">
               <div class="row-left gap-4">
                  <UCard title="Submission File" class="grow">
                     <dl>
                        <dt>Filename</dt>  
                        <dd>{{ row.original.newFile.fileName }}</dd>
                        <dt>Size</dt>  
                        <dd>{{ $formatFileSize(row.original.newFile.fileSize) }}</dd>
                        <dt>Hash</dt>  
                        <dd>{{ row.original.newFile.hash }}</dd>
                        <dt>Bag name</dt>  
                        <dd>{{ row.original.newFile.bagName }}</dd>
                     </dl>
                  </UCard>
                  <UCard title="Conflicting File" class="grow">
                     <dl v-if="conflictFileExists(row.original)">
                        <dt>Filename</dt>  
                        <dd>{{ conflictFile(row.original).fileName }}</dd>
                        <dt>Size</dt>  
                        <dd>{{ $formatFileSize( conflictFile(row.original).fileSize ) }}</dd>
                        <dt>Hash</dt>  
                        <dd>{{ conflictFile(row.original).hash }}</dd>
                        <dt>Bag name</dt>  
                        <dd>{{ conflictFile(row.original).bagName }}</dd>
                     </dl>
                     <div v-else>Not Found</div>
                  </UCard>
               </div>
            </template>
            <template #createdAt-cell="{ row }">
               {{ $formatDateTime(row.original.createdAt) }}
            </template>
            <template #conflictFile-cell="{ row }">
               <span v-if="conflictFileExists(row.original)">{{ conflictFile(row.original).fileName }}</span>
               <span v-else>Not Found</span>
            </template>
            <template #ignored-cell="{ row }">
               <div class="bg-brand-red-A check w-5 h-5 rounded-full border-2 border-black" 
                  :class="{'bg-brand-green!': row.original.ignored}">
               </div>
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
const expanded = ref({})

const columns = [
   { accessorKey: 'expand', header: ""},
   { accessorKey: 'createdAt', header: 'Timestamp', meta: { class: { th: 'w-[180px]!', td: 'w-[180px]!' } } }, 
   { id: 'filename', accessorKey: 'newFile.fileName', header: 'Filename'},
   { accessorKey: 'basis', header: 'Type'},
   { id: 'conflictFile', header: 'Conflicting File'},
   { accessorKey: 'ignored', header: 'Ignored', meta: { class: { th: 'w-6!', td: 'w-6!' } } }, 
]

const conflictFileExists = ( (conflict) => {
   return (conflict.aptConflict || conflict.localConflict)
})

const conflictFile = ( (conflict) => {
   if (conflict.aptConflict) return conflict.aptConflict
   return conflict.localConflict
})

</script>

<style lang="scss" scoped>
dt {
   font-weight: bold;
}
dd {
   margin: 0 0 5px 20px;
}
</style>
