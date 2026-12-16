const button = document.getElementById("share");
button.addEventListener("click", async () => {
  const text = "Logical Screen Mapper \u2014 Place the same drawing on different screens and see how resolution changes the accuracy of its points. Try this educational RFC 5 utility: https://sreenivas-sadhu-prabhakara.github.io/rfc-0005-screen-mapper/";
  try { await navigator.clipboard.writeText(text); document.getElementById("share-status").textContent = "Copied. Share it wherever you choose."; }
  catch { document.getElementById("share-status").textContent = text; }
});
