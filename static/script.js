document.addEventListener("DOMContentLoaded", () => {
  const num = document.getElementById("num");
  const btn = document.getElementById("btn");

  btn.addEventListener("click", async () => {
    try {
      const res = await fetch("/number");
      if (!res.ok) {
        num.textContent = `Error ${res.status}`;
        return;
      }
      const data = await res.json();
      num.textContent = data.n;
    } catch (err) {
      num.textContent = "Network error";
      console.error(err);
    }
  });
});

