

// Navbar

 const userLinksBtn = document.getElementById('userLinksBtn');
  const switchAccountBtn = document.getElementById('switchAccountBtn');
  const userLinksPopup = document.getElementById('userLinksPopup');
  const switchAccountPopup = document.getElementById('switchAccountPopup');

  function togglePopup(popup) {
    popup.classList.toggle('hidden');
  }

  userLinksBtn.addEventListener('click', () => {
    togglePopup(userLinksPopup);
    switchAccountPopup.classList.add('hidden');
  });

  switchAccountBtn.addEventListener('click', () => {
    togglePopup(switchAccountPopup);
    userLinksPopup.classList.add('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!userLinksBtn.contains(e.target) && !userLinksPopup.contains(e.target)) {
      userLinksPopup.classList.add('hidden');
    }
    if (!switchAccountBtn.contains(e.target) && !switchAccountPopup.contains(e.target)) {
      switchAccountPopup.classList.add('hidden');
    }
  });

    // Search model
    $('.search-switch').on('click', function () {
        $('.search-model').fadeIn(400);
    });

    $('.search-close-switch').on('click', function () {
        $('.search-model').fadeOut(400, function () {
            $('#search-input').val('');
        });
    });

    // Sign Up Form
    $('.signup-switch').on('click', function () {
        $('.signup-section').fadeIn(400);
    });

    $('.signup-close').on('click', function () {
        $('.signup-section').fadeOut(400);
    });

 