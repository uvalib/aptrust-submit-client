import ConfirmModal from "../components/ConfirmModal.vue"

export async function useConfirm( title, message, approveLabel, cancelLabel ) {
   const confirm =  useOverlay().create(ConfirmModal, {destroyOnClose: true})
   const opened = confirm.open({title: title, message: message, approveLabel: approveLabel, cancelLabel: cancelLabel})
   return await opened.result
}