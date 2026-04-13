/*  ============================================================
    ONLINE REGISTRATION SYSTEM — script.js
    Concept: Forms, Validation, Events (jQuery + Vanilla JS)
    ============================================================ */

$(document).ready(function () {

  /* ─────────────────────────────────────────
     1. CURRENT STEP TRACKER
  ───────────────────────────────────────── */
  let currentStep = 1;

  /* ─────────────────────────────────────────
     2. HELPER: Show / Clear error on a field
  ───────────────────────────────────────── */
  function showError(fieldId, message) {
    const group = $('#group-' + fieldId);
    const errSpan = $('#err-' + fieldId);
    group.removeClass('valid').addClass('invalid');
    errSpan.text(message);
  }

  function clearError(fieldId) {
    const group = $('#group-' + fieldId);
    const errSpan = $('#err-' + fieldId);
    group.removeClass('invalid');
    errSpan.text('');
  }

  function showSuccess(fieldId) {
    const group = $('#group-' + fieldId);
    group.removeClass('invalid').addClass('valid');
    $('#err-' + fieldId).text('');
  }

  /* ─────────────────────────────────────────
     3. VALIDATION RULES (per field)
  ───────────────────────────────────────── */

  // --- First Name ---
  function validateFirstName(trigger) {
    const val = $('#firstName').val().trim();
    if (val === '') {
      trigger && showError('firstName', 'First name is required.');
      return false;
    } else if (val.length < 2) {
      showError('firstName', 'At least 2 characters required.');
      return false;
    } else if (!/^[A-Za-z\s'-]+$/.test(val)) {
      showError('firstName', 'Only letters, spaces, apostrophes allowed.');
      return false;
    }
    showSuccess('firstName');
    return true;
  }

  // --- Last Name ---
  function validateLastName(trigger) {
    const val = $('#lastName').val().trim();
    if (val === '') {
      trigger && showError('lastName', 'Last name is required.');
      return false;
    } else if (val.length < 2) {
      showError('lastName', 'At least 2 characters required.');
      return false;
    } else if (!/^[A-Za-z\s'-]+$/.test(val)) {
      showError('lastName', 'Only letters, spaces, apostrophes allowed.');
      return false;
    }
    showSuccess('lastName');
    return true;
  }

  // --- Email ---
  function validateEmail(trigger) {
    const val = $('#email').val().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (val === '') {
      trigger && showError('email', 'Email address is required.');
      return false;
    } else if (!emailRegex.test(val)) {
      showError('email', 'Enter a valid email (e.g. user@example.com).');
      return false;
    }
    showSuccess('email');
    return true;
  }

  // --- Phone ---
  function validatePhone(trigger) {
    const val = $('#phone').val().trim();
    const phoneRegex = /^[+]?[\d\s\-().]{7,15}$/;
    if (val === '') {
      trigger && showError('phone', 'Phone number is required.');
      return false;
    } else if (!phoneRegex.test(val)) {
      showError('phone', 'Enter a valid phone number (7–15 digits).');
      return false;
    }
    showSuccess('phone');
    return true;
  }

  // --- Date of Birth ---
  function validateDob(trigger) {
    const val = $('#dob').val();
    if (val === '') {
      trigger && showError('dob', 'Date of birth is required.');
      return false;
    }
    const dob = new Date(val);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    if (age < 13) {
      showError('dob', 'You must be at least 13 years old.');
      return false;
    }
    if (age > 120) {
      showError('dob', 'Please enter a valid date of birth.');
      return false;
    }
    showSuccess('dob');
    return true;
  }

  // --- Username ---
  function validateUsername(trigger) {
    const val = $('#username').val().trim();
    if (val === '') {
      trigger && showError('username', 'Username is required.');
      return false;
    } else if (val.length < 4) {
      showError('username', 'Username must be at least 4 characters.');
      return false;
    } else if (val.length > 20) {
      showError('username', 'Username must be 20 characters or less.');
      return false;
    } else if (!/^[a-zA-Z0-9_.-]+$/.test(val)) {
      showError('username', 'Only letters, numbers, _, ., - allowed.');
      return false;
    }
    showSuccess('username');
    return true;
  }

  // --- Password + Strength ---
  function validatePassword(trigger) {
    const val = $('#password').val();
    if (val === '') {
      trigger && showError('password', 'Password is required.');
      updateStrength(0, '');
      return false;
    }

    let strength = 0;
    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    updateStrength(strength, val.length);

    if (val.length < 8) {
      showError('password', 'Password must be at least 8 characters.');
      return false;
    } else if (!/[0-9]/.test(val)) {
      showError('password', 'Include at least one number.');
      return false;
    } else if (!/[^A-Za-z0-9]/.test(val)) {
      showError('password', 'Include at least one special character (!@#$...).');
      return false;
    }
    showSuccess('password');
    return true;
  }

  function updateStrength(score, len) {
    const fill = $('#strengthFill');
    const label = $('#strengthLabel');
    if (!len) { fill.css({ width: '0%', background: '#eee' }); label.text(''); return; }

    const levels = [
      { w: '20%', bg: '#e63946', text: 'Weak', color: '#e63946' },
      { w: '45%', bg: '#f4a261', text: 'Fair', color: '#f4a261' },
      { w: '70%', bg: '#e9c46a', text: 'Good', color: '#e9c46a' },
      { w: '100%', bg: '#2a9d8f', text: 'Strong', color: '#2a9d8f' },
    ];
    const idx = Math.max(0, Math.min(score - 1, 3));
    const level = score === 0 ? levels[0] : levels[idx];
    fill.css({ width: level.w, background: level.bg });
    label.text(level.text).css('color', level.color);
  }

  // --- Confirm Password ---
  function validateConfirmPassword(trigger) {
    const pw = $('#password').val();
    const cpw = $('#confirmPassword').val();
    if (cpw === '') {
      trigger && showError('confirmPassword', 'Please confirm your password.');
      return false;
    } else if (cpw !== pw) {
      showError('confirmPassword', 'Passwords do not match.');
      return false;
    }
    showSuccess('confirmPassword');
    return true;
  }

  // --- Gender ---
  function validateGender() {
    const val = $('input[name="gender"]:checked').val();
    if (!val) {
      showError('gender', 'Please select your gender.');
      return false;
    }
    clearError('gender');
    return true;
  }

  // --- Country ---
  function validateCountry(trigger) {
    const val = $('#country').val();
    if (!val) {
      trigger && showError('country', 'Please select your country.');
      return false;
    }
    showSuccess('country');
    return true;
  }

  // --- Terms ---
  function validateTerms() {
    if (!$('#terms').is(':checked')) {
      showError('terms', 'You must accept the Terms & Conditions.');
      return false;
    }
    clearError('terms');
    return true;
  }

  /* ─────────────────────────────────────────
     4. LIVE (REAL-TIME) EVENT BINDINGS
        Using jQuery .on() for input/change
  ───────────────────────────────────────── */

  // First Name — validate while typing
  $('#firstName').on('input', function () { validateFirstName(true); });
  $('#firstName').on('blur', function () { validateFirstName(true); });

  // Last Name
  $('#lastName').on('input', function () { validateLastName(true); });
  $('#lastName').on('blur', function () { validateLastName(true); });

  // Email
  $('#email').on('input', function () { validateEmail(true); });
  $('#email').on('blur', function () { validateEmail(true); });

  // Phone
  $('#phone').on('input', function () { validatePhone(true); });
  $('#phone').on('blur', function () { validatePhone(true); });

  // Date of Birth
  $('#dob').on('change', function () { validateDob(true); });

  // Username
  $('#username').on('input', function () { validateUsername(true); });
  $('#username').on('blur', function () { validateUsername(true); });

  // Password
  $('#password').on('input', function () {
    validatePassword(true);
    // Also re-validate confirm if it has a value
    if ($('#confirmPassword').val()) validateConfirmPassword(true);
  });

  // Confirm Password
  $('#confirmPassword').on('input', function () { validateConfirmPassword(true); });
  $('#confirmPassword').on('blur', function () { validateConfirmPassword(true); });

  // Gender (radio buttons)
  $('input[name="gender"]').on('change', validateGender);

  // Country
  $('#country').on('change', function () { validateCountry(true); });

  // Terms
  $('#terms').on('change', validateTerms);

  /* ─────────────────────────────────────────
     5. PASSWORD TOGGLE VISIBILITY
  ───────────────────────────────────────── */
  $('#togglePassword').on('click', function () {
    const input = $('#password');
    const isText = input.attr('type') === 'text';
    input.attr('type', isText ? 'password' : 'text');
    $(this).text(isText ? '👁' : '🙈');
  });

  $('#toggleConfirmPassword').on('click', function () {
    const input = $('#confirmPassword');
    const isText = input.attr('type') === 'text';
    input.attr('type', isText ? 'password' : 'text');
    $(this).text(isText ? '👁' : '🙈');
  });

  /* ─────────────────────────────────────────
     6. PROGRESS BAR UPDATE
  ───────────────────────────────────────── */
  function updateProgress(step) {
    const pct = { 1: '33.3%', 2: '66.6%', 3: '100%' };
    $('#progressBar').css('width', pct[step]);
  }

  /* ─────────────────────────────────────────
     7. STEP INDICATOR UPDATE
  ───────────────────────────────────────── */
  function updateStepIndicators(step) {
    for (let i = 1; i <= 3; i++) {
      const el = $('#step-indicator-' + i);
      el.removeClass('active done');
      if (i < step) el.addClass('done');
      else if (i === step) el.addClass('active');
    }
  }

  /* ─────────────────────────────────────────
     8. GO TO STEP (animate)
  ───────────────────────────────────────── */
  function goToStep(stepNum) {
    $('#step' + currentStep).addClass('hidden');
    $('#step' + stepNum).removeClass('hidden');
    currentStep = stepNum;
    updateProgress(stepNum);
    updateStepIndicators(stepNum);
    // Scroll to top of card on mobile
    $('.right-panel').animate({ scrollTop: 0 }, 200);
  }

  /* ─────────────────────────────────────────
     9. STEP 1 → STEP 2: Validate all step 1 fields
  ───────────────────────────────────────── */
  $('#nextToStep2').on('click', function () {
    const ok =
      validateFirstName(true) &
      validateLastName(true) &
      validateEmail(true) &
      validatePhone(true) &
      validateDob(true);

    if (ok) {
      goToStep(2);
    } else {
      // Shake button to indicate errors
      $(this).css('animation', 'shake 0.3s ease');
      setTimeout(() => $(this).css('animation', ''), 400);
    }
  });

  /* ─────────────────────────────────────────
     10. STEP 2 → STEP 3: Validate all step 2 fields
  ───────────────────────────────────────── */
  $('#nextToStep3').on('click', function () {
    const ok =
      validateUsername(true) &
      validatePassword(true) &
      validateConfirmPassword(true) &
      validateGender() &
      validateCountry(true);

    if (ok) {
      buildSummary();
      goToStep(3);
    } else {
      $(this).css('animation', 'shake 0.3s ease');
      setTimeout(() => $(this).css('animation', ''), 400);
    }
  });

  /* ─────────────────────────────────────────
     11. BACK BUTTONS
  ───────────────────────────────────────── */
  $('#backToStep1').on('click', function () { goToStep(1); });
  $('#backToStep2').on('click', function () { goToStep(2); });

  /* ─────────────────────────────────────────
     12. BUILD SUMMARY (Step 3)
  ───────────────────────────────────────── */
  function buildSummary() {
    const data = {
      'First Name':  $('#firstName').val().trim(),
      'Last Name':   $('#lastName').val().trim(),
      'Email':       $('#email').val().trim(),
      'Phone':       $('#phone').val().trim(),
      'Date of Birth': $('#dob').val(),
      'Username':    $('#username').val().trim(),
      'Gender':      $('input[name="gender"]:checked').val() || '—',
      'Country':     $('#country option:selected').text(),
    };

    let html = '';
    $.each(data, function (label, value) {
      html += `
        <div class="summary-item">
          <span class="s-label">${label}</span>
          <span class="s-value">${value}</span>
        </div>`;
    });
    $('#summaryBox').html(html);
  }

  /* ─────────────────────────────────────────
     13. FINAL FORM SUBMIT
  ───────────────────────────────────────── */
  $('#registrationForm').on('submit', function (e) {
    e.preventDefault();

    const termsOk = validateTerms();
    if (!termsOk) return;

    // Simulate submission (loading state)
    const btn = $('#submitBtn');
    btn.text('Registering…').prop('disabled', true).css('opacity', '0.8');

    setTimeout(function () {
      // Hide form, show success
      $('#registrationForm').addClass('hidden');
      $('#successScreen').removeClass('hidden');
    }, 1200);
  });

  /* ─────────────────────────────────────────
     14. INIT
  ───────────────────────────────────────── */
  updateProgress(1);
  updateStepIndicators(1);

}); // end document.ready