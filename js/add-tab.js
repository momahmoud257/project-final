const languageContainer = document.getElementById('languageContainer');
  const languageInput = document.getElementById('languageInput');
  const addTagBtn = document.getElementById('addTagBtn');

  addTagBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const lang = languageInput.value.trim();
    if (lang === '') return;

    const badge = document.createElement('span');
    badge.className = 'badge bg-light text-dark border';
    badge.innerHTML = `${lang} <span class="text-danger ms-1" style="cursor:pointer;">×</span>`;

    badge.querySelector('span').addEventListener('click', () => badge.remove());

    languageContainer.appendChild(badge);

    languageInput.value = '';
  });