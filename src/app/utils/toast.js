class Toast {
  success(message) {
    // Implement your preferred toast notification
    // Could be react-hot-toast, react-toastify, etc.
    console.log("Success:", message);
    alert(message); // Fallback
  }

  error(message) {
    console.error("Error:", message);
    alert(message); // Fallback
  }

  info(message) {
    console.log("Info:", message);
    alert(message); // Fallback
  }
}

export const toast = new Toast();
