function increase(btn) {
    let current = parseInt(btn.innerText.replace("%", "")) || 0;
    if (current < 100) {
      current += 10;  // ✅ har click pe +10%
      btn.innerText = current + "%";
    }
  }