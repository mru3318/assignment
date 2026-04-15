import Swal from "sweetalert2";

const toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2200,
  timerProgressBar: true,
});

export function showSuccessToast(message) {
  return toast.fire({
    icon: "success",
    title: message,
  });
}

export function showInfoToast(message) {
  return toast.fire({
    icon: "info",
    title: message,
  });
}

export function showErrorAlert(message, title = "Something went wrong") {
  return Swal.fire({
    icon: "error",
    title,
    text: message || "Please try again.",
    confirmButtonText: "OK",
  });
}

export function showValidationAlert(message) {
  return Swal.fire({
    icon: "warning",
    title: "Validation Error",
    text: message,
    confirmButtonText: "Got it",
  });
}

export async function confirmDangerAction({
  title,
  text,
  confirmButtonText = "Confirm",
}) {
  const result = await Swal.fire({
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText: "Cancel",
    confirmButtonColor: "#dc2626",
  });

  return result.isConfirmed;
}
