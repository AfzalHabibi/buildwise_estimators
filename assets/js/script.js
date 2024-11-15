const currentUrl = window.location.pathname;
// console.log("." + currentUrl.trim());
const links = document.querySelectorAll(".pages-links li a");

links.forEach((link) => {
  console.log(link.getAttribute("href"));
  console.log("currnentUrl   " + currentUrl);

  if (
    link.getAttribute("href") === currentUrl.trim() ||
    link.getAttribute("href") === currentUrl.trim() + ".html"
  ) {
    if (link.getAttribute("href") == "/index.html") {
      link.style.borderBottom = "1px solid var(--orange2)";
      link.style.borderLeft = "2px solid var(--orange2)";
      link.style.boxShadow = "-5px 5px 5px -5px var(--orange2)";
      link.style.color = "#fff";
    } else {
      link.style.borderBottom = "1px solid var(--orange2)";
      link.style.borderLeft = "2px solid var(--orange2)";
      link.style.boxShadow = "-5px 5px 5px -5px var(--orange2)";
      link.style.color = "#fff";
    }
  }
});
