const summary = document.getElementById('summaryText').innerText;
const copyButtons = [
  document.getElementById('copySummaryBtn'),
  document.getElementById('copySummaryBtn2'),
];

async function copySummary() {
  try {
    await navigator.clipboard.writeText(summary);
    copyButtons.forEach((btn) => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = old), 1500);
    });
  } catch (e) {
    alert('Copy failed. You can still select the text and copy it manually.');
  }
}

copyButtons.forEach((btn) => btn && btn.addEventListener('click', copySummary));

const tabData = {
  overview: 'A polished one-page home for a playful two-person investing challenge. Built to look like a real boutique investment brand.',
  mission: 'Each month one founder selects a company, both contribute £40, and the pick is recorded as a mission with a thesis.',
  share: 'A clean public summary that works in a WhatsApp group, on a shared link, or as a simple site for tracking picks.',
};

const tabs = document.querySelectorAll('.tab');
const tabCopy = document.getElementById('tabCopy');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const key = tab.dataset.tab;
    tabCopy.textContent = tabData[key] || tabData.overview;
  });
});
