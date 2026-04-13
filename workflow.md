# 📋 Online Registration System — Project Workflow

## 🗂 Project Structure

```
Online Registration System/
├── index.html      ← Structure & markup
├── style.css       ← All styling & animations
├── script.js       ← jQuery logic, validation, events
└── workflow.md     ← This file
```

---

## 🔄 Application Workflow (Step-by-Step)

```
[Browser Loads index.html]
        ↓
[jQuery DOM Ready fires in script.js]
        ↓
[Step 1 Displayed — Personal Info]
   • User types → live input/blur events fire
   • Each field validated in real-time
   • ✔ tick shown on valid | red error shown on invalid
        ↓
[User clicks "Next Step →"]
   → All Step 1 fields re-validated
   → If any invalid → shake button, show errors
   → If all valid  → animate to Step 2
        ↓
[Step 2 Displayed — Account Setup]
   • Password field shows strength meter (Weak/Fair/Good/Strong)
   • Confirm Password cross-checks live
   • Toggle eye button for password visibility
        ↓
[User clicks "Next Step →"]
   → All Step 2 fields re-validated
   → If all valid → build summary, animate to Step 3
        ↓
[Step 3 — Review & Submit]
   • Summary of all entered data shown
   • User must check Terms & Conditions
        ↓
[User clicks "Register Now"]
   → Terms validated
   → 1.2s simulated loading
   → Success screen displayed 🎉
```

---

## 🧠 Core Concepts Used

| Concept | Where Used |
|---|---|
| **HTML5 Forms** | `<form>`, `<input>`, `<select>`, `<textarea>`, `novalidate` |
| **CSS3 Animations** | `shake` keyframe, transitions, strength bar animation |
| **JavaScript Events** | `input`, `blur`, `change`, `click`, `submit` |
| **jQuery `.on()`** | All event listeners use jQuery's `.on()` method |
| **Live Validation** | Runs on every `input` keystroke — not on submit |
| **DOM Manipulation** | `$('#id').text()`, `.addClass()`, `.removeClass()` |
| **Form Steps** | `.hidden` class toggled to show/hide steps |
| **Regex** | Used to validate email, phone, name, username patterns |

---

## ✅ Validation Rules Summary

### Step 1 — Personal Info

| Field | Rule |
|---|---|
| First Name | Required, min 2 chars, letters/spaces/apostrophes only |
| Last Name | Required, min 2 chars, letters/spaces/apostrophes only |
| Email | Required, valid format (user@domain.ext) |
| Phone | Required, 7–15 digits, allows +, spaces, dashes |
| Date of Birth | Required, user must be 13+ years old |

### Step 2 — Account Setup

| Field | Rule |
|---|---|
| Username | Required, 4–20 chars, letters/numbers/`_.-` only |
| Password | Required, 8+ chars, at least 1 number + 1 special char |
| Confirm Password | Must exactly match Password field |
| Gender | At least one radio option must be selected |
| Country | Must select from dropdown (not blank) |

### Step 3 — Confirm

| Field | Rule |
|---|---|
| Terms & Conditions | Checkbox must be checked before submit |

---

## 🎨 CSS Classes for Validation States

```css
.field-group.valid   → green border, light green bg, ✔ tick visible
.field-group.invalid → red border, light red bg, shake animation
```

---

## 📌 Key jQuery Patterns Used

```js
// Live validation on typing
$('#fieldId').on('input', function() { validateField(true); });

// Add/remove visual state classes
$('#group-fieldId').addClass('valid');
$('#group-fieldId').addClass('invalid');

// Show error message
$('#err-fieldId').text('Error message here');

// Check radio / checkbox
$('input[name="gender"]:checked').val();
$('#terms').is(':checked');

// Navigate steps
$('#step1').addClass('hidden');
$('#step2').removeClass('hidden');
```

---

## 🧪 How to Test

1. Open `index.html` in a browser (no server needed)
2. Try clicking **Next** without filling any fields → errors appear
3. Type in each field → see live feedback as you type
4. Test weak vs strong passwords
5. Enter mismatched passwords → see instant error
6. Complete all steps → see summary → submit → success screen