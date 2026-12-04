<template>
   <UCard title="Submission Approval" class="flex-11/12 sm:flex-1/3">
      <div class="column gap-2 pb-6">
         <div>These materials have been queued for submission to AP Trust.</div>
         <div>
            Please review them to ensure that they have been submitted in accordance with the Library's preservation plans 
            and that the submission is complete.  To access individual files, please consult the originating system. 
         </div>
         <div>When you're satisfied that the materials are complete, should be sent to AP Trust, and you have selected the appropriate storage option, please click "Submit".</div>
         <div>The remainder of the submission process may take several days.</div>
         <div><span class="font-bold!">Note</span>: Your selection of storage location cannot be changed once submitted.</div>
      </div>
      <div class="column gap-4">
         <div class="column gap-0">
            <label class="font-bold!" for="apt-storage">Storage</label>
            <USelect inputId="apt-storage" v-model="storage" :items="storageOptions" placeholder="Select an option" class="w-full" />
         </div>
         <div class="row-right gap-2">
            <UButton color="error" label="Cancel Submission" @click="cancelClicked"/>
            <UButton label="Approve Submission" @click="approveClicked"/>
         </div>
      </div>
   </UCard>
</template>

<script setup>
import { ref,computed } from 'vue'
import { useSubmissionsStore } from "@/stores/submissions"
import { useSystemStore } from "@/stores/system"
import { useConfirm } from "@/composables/useConfirm"

const system = useSystemStore()
const submission = useSubmissionsStore()

const storage = ref(submission.detail.storage)

const storageOptions = computed( () => {
   let out = [] 
   system.storageOptions.forEach( c=> {
      out.push(c.value)
   })
   return out
})

const cancelClicked = (async ()=> {
   const msg = `This APTrust submission will be canceled. Are you sure?`
   const resp = await useConfirm("Confirm Cancel Submission", msg, "Yes", "No")
   if (resp) {
      submission.cancel()
   } 
})

const approveClicked = (async ()=> {
   const msg = `All bags associated with this submission will be sent to APTrust. Are you sure?`
   const resp = await useConfirm("Confirm Submission", msg, "Yes", "No")
   if (resp) {
      submission.approve(storage.value)
   } 
})

</script>

<style lang="scss" scoped>
</style>