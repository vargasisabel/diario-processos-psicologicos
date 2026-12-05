document.addEventListener("DOMContentLoaded", function () {
  // Check if the library loaded properly
  if (typeof St === "undefined" || typeof St.PageFlip === "undefined") {
    console.error("PageFlip library not loaded.");
    return;
  }

  // Initialize PageFlip
  const bookContainer = document.getElementById("book");
  const pageSelect = document.getElementById("page-select");
  const exportPdfBtn = document.getElementById("btn-export-pdf");
  const toggleControlsBtn = document.getElementById("btn-toggle-controls");
  const controlsPanel = document.getElementById("controls-panel");
  const printSheet = document.getElementById("print-sheet");
  const pageElements = Array.from(document.querySelectorAll(".page"));

  // Unhide the book for initialization
  bookContainer.style.display = "block";

  const isMobilePortrait =
    window.innerWidth <= 540 && window.innerHeight >= 600;
  const baseWidth = isMobilePortrait ? 370 : 400;
  const baseHeight = isMobilePortrait ? 575 : 550;

  if (isMobilePortrait) {
    bookContainer.classList.add("is-tall-mobile");
    document.documentElement.style.setProperty(
      "--book-ratio",
      (baseWidth / baseHeight).toFixed(4)
    );
  }

  const pageFlip = new St.PageFlip(bookContainer, {
    width: baseWidth, // base width
    height: baseHeight, // base height
    size: "stretch", // Automatically adjust size
    minWidth: 270,
    maxWidth: 500,
    minHeight: 240,
    maxHeight: 700,
    drawShadow: true,
    showCover: true,
    usePortrait: true, // Allow single page mode on mobile
    mobileScrollSupport: false,
    maxShadowOpacity: 0.5,
    flippingTime: 1000,
  });

  let lastMode = null;
  function syncBookRatio(mode) {
    if (mode !== "portrait" && mode !== "landscape") return;
    const isPortrait = mode === "portrait";
    const ratio = isPortrait
      ? baseWidth / baseHeight
      : (baseWidth * 2) / baseHeight;
    document.documentElement.style.setProperty(
      "--book-ratio",
      ratio.toFixed(4)
    );
    if (lastMode !== null && lastMode !== mode) {
      requestAnimationFrame(() => pageFlip.update());
    }
    lastMode = mode;
  }

  function syncSelectWithCurrentPage() {
    if (!pageSelect) return;
    const currentIndex = pageFlip.getCurrentPageIndex();
    const matchingOption = Array.from(pageSelect.options).find(
      (opt) => Number(opt.value) === currentIndex
    );
    if (matchingOption) {
      pageSelect.value = matchingOption.value;
    }
  }

  function setControlsMinimized(minimized) {
    document.body.classList.toggle("controls-minimized", minimized);
    if (toggleControlsBtn) {
      toggleControlsBtn.setAttribute("aria-expanded", String(!minimized));
      toggleControlsBtn.textContent = minimized
        ? "Mostrar barra"
        : "Minimizar barra";
    }
    if (controlsPanel) {
      controlsPanel.setAttribute("aria-hidden", String(minimized));
    }
    requestAnimationFrame(() => {
      pageFlip.update();
    });
  }

  if (toggleControlsBtn) {
    toggleControlsBtn.addEventListener("click", () => {
      const isMinimized = document.body.classList.contains("controls-minimized");
      setControlsMinimized(!isMinimized);
    });
  }

  pageFlip.on("init", (e) => {
    const mode = e && e.data ? e.data.mode : null;
    syncBookRatio(mode);
    syncSelectWithCurrentPage();
  });

  pageFlip.on("changeOrientation", (e) => {
    const mode =
      e && typeof e.data === "string"
        ? e.data
        : e && e.data
          ? e.data.mode
          : null;
    syncBookRatio(mode);
  });

  pageFlip.on("flip", () => {
    syncSelectWithCurrentPage();
  });

  // Load pages from HTML elements
  pageFlip.loadFromHTML(pageElements);

  // Navegação direta por página / processo psicológico
  if (pageSelect) {
    pageSelect.addEventListener("change", (e) => {
      const targetIndex = Number(e.target.value);
      if (Number.isInteger(targetIndex) && targetIndex >= 0) {
        pageFlip.turnToPage(targetIndex);
      }
    });
  }

  // Button controls
  document.getElementById("btn-prev").addEventListener("click", () => {
    pageFlip.flipPrev();
  });

  document.getElementById("btn-next").addEventListener("click", () => {
    pageFlip.flipNext();
  });

  // Preparação de conteúdo limpo para exportar / imprimir como PDF
  function buildPrintContent() {
    if (!printSheet) return;
    printSheet.innerHTML = "";

    // Índices das páginas de conteúdo (Índice [2] até Citações [19])
    for (let i = 2; i <= 19; i++) {
      const pageEl = pageElements[i];
      if (!pageEl) continue;
      const contentEl = pageEl.querySelector(".page-content");
      if (!contentEl) continue;

      const clone = contentEl.cloneNode(true);
      clone.querySelectorAll(".page-number, .quotes-mark").forEach((el) => {
        el.remove();
      });

      const section = document.createElement("section");
      section.className = "print-page";
      section.appendChild(clone);
      printSheet.appendChild(section);
    }
  }

  function exportAsPdf() {
    buildPrintContent();
    window.print();
  }

  if (exportPdfBtn) {
    exportPdfBtn.addEventListener("click", exportAsPdf);
  }

  window.addEventListener("afterprint", () => {
    if (printSheet) {
      printSheet.innerHTML = "";
    }
  });

  // Optional: Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (document.activeElement === pageSelect) return;
    if (e.key === "ArrowLeft") {
      pageFlip.flipPrev();
    } else if (e.key === "ArrowRight") {
      pageFlip.flipNext();
    }
  });
});
