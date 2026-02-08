const CARD_SHARE_URL = "https://github.com/rebeccawooten107-byte/RIDEWITHREBECCAWOOTEN";

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

const setTempLabel = (button, text, fallback) => {
  if (!button) {
    return;
  }

  const original = button.textContent;
  button.textContent = text;
  setTimeout(() => {
    button.textContent = fallback ?? original;
  }, 1600);
};

const copyToClipboard = async (text, button) => {
  try {
    await navigator.clipboard.writeText(text);
    setTempLabel(button, "Copied", "Copy Referral");
  } catch (error) {
    window.location.href = text;
  }
};

const copyButton = document.querySelector('[data-action="copy-link"]');
if (copyButton) {
  copyButton.addEventListener("click", () => {
    copyToClipboard(CARD_SHARE_URL, copyButton);
  });
}

const textButton = document.querySelector('[data-action="text-share"]');
if (textButton) {
  textButton.addEventListener("click", () => {
    const message = `Rebecca Wooten Fetii referral: ${CARD_SHARE_URL}`;
    window.location.href = `sms:?&body=${encodeURIComponent(message)}`;
  });
}
