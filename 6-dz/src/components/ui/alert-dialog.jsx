import { AlertDialog } from "@base-ui/react/alert-dialog";
import s from "./alert-dialog.module.css";

export const AlertDialogRoot = AlertDialog.Root;
export const AlertDialogTrigger = AlertDialog.Trigger;
export const AlertDialogPortal = AlertDialog.Portal;
export const AlertDialogBackdrop = AlertDialog.Backdrop;
export const AlertDialogPopup = AlertDialog.Popup;
export const AlertDialogTitle = AlertDialog.Title;
export const AlertDialogDescription = AlertDialog.Description;
export const AlertDialogClose = AlertDialog.Close;

export const DeleteAlertDialog = ({ title, onConfirm }) => (
  <AlertDialog.Root>
    <AlertDialog.Trigger
      render={
        <button type="button" className={s.deleteTrigger}>
          Удалить
        </button>
      }
    />

    <AlertDialog.Portal>
      <AlertDialog.Backdrop className={s.backdrop} />
      <AlertDialog.Popup className={s.popup}>
        <AlertDialog.Title className={s.title}>
          Удалить товар?
        </AlertDialog.Title>
        <AlertDialog.Description className={s.description}>
          Товар «{title}» будет удалён без возможности восстановления.
        </AlertDialog.Description>

        <div className={s.actions}>
          <AlertDialog.Close
            render={
              <button type="button" className={s.cancelButton}>
                Отмена
              </button>
            }
          />
          <AlertDialog.Close
            render={
              <button
                type="button"
                className={s.confirmButton}
                onClick={onConfirm}
              >
                Удалить
              </button>
            }
          />
        </div>
      </AlertDialog.Popup>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);
