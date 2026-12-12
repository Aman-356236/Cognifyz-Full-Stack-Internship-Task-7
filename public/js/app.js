
document.addEventListener("DOMContentLoaded", () => {

  // Search form validation and loading state
  const searchForm = document.querySelector(".search-form");
  const searchInput = searchForm?.querySelector('input[name="username"]');
  const searchButton = searchForm?.querySelector('button[type="submit"]');

  if (searchForm && searchInput && searchButton) {
    searchForm.addEventListener("submit", (event) => {
      const username = searchInput.value.trim();

      if (!username) {
        event.preventDefault();
        searchInput.focus();
        alert("Please enter a GitHub username.");
        return;
      }

      searchInput.value = username;
      searchButton.disabled = true;
      searchButton.textContent = "Searching...";
    });
  }

  // Repository filtering
  const repoSearch = document.querySelector("#repoSearch");
  const repoCards = document.querySelectorAll(".repo-card");
  const noRepoMatch = document.querySelector("#noRepoMatch");

  if (repoSearch && repoCards.length) {
    repoSearch.addEventListener("input", () => {
      const query = repoSearch.value.toLowerCase().trim();
      let visibleCount = 0;

      repoCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        const matches = text.includes(query);

        card.style.display = matches ? "" : "none";

        if (matches) visibleCount++;
      });

      if (noRepoMatch) {
        noRepoMatch.hidden = visibleCount !== 0;
      }
    });
  }

  // Copy actual GitHub profile URL
  const copyButton = document.querySelector("#copyProfileLink");

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const profileUrl = copyButton.dataset.profileUrl;

      try {
        await navigator.clipboard.writeText(profileUrl);

        const originalText = copyButton.textContent;
        copyButton.textContent = "Copied Successfully!";

        setTimeout(() => {
          copyButton.textContent = originalText;
        }, 1800);

      } catch (error) {
        alert("Unable to copy the link. Please copy it manually.");
      }
    });
  }

});
