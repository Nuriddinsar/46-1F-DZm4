import { AlertDialog } from '@base-ui/react/alert-dialog';

export default function Delete({ onConfirm }) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger className="inline-flex h-[38px] items-center justify-center rounded-md border border-red-300 px-3 text-sm text-red-700 hover:bg-red-50">
        Удалить
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
        <AlertDialog.Popup className="fixed left-1/2 top-1/2 flex w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-lg border bg-white p-6 text-gray-900 shadow-lg">
          <div className="flex flex-col gap-2">
            <AlertDialog.Title className="text-lg font-semibold">
              Удалить комментарий?
            </AlertDialog.Title>
            <AlertDialog.Description className="text-sm text-gray-600">
              Это действие нельзя отменить.
            </AlertDialog.Description>
          </div>
          <div className="flex justify-end gap-2">
            <AlertDialog.Close className="rounded-md border px-3 py-2 text-sm hover:bg-gray-100">
              Отмена
            </AlertDialog.Close>
            <AlertDialog.Close
              className="rounded-md bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
              onClick={onConfirm}
            >
              Удалить
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
