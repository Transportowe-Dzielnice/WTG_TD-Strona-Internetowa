
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

import {
  SUPABASE_URL,
  SUPABASE_KEY
} from "./config.js";

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const message = document.getElementById("message");

function showMessage(text) {
  message.textContent = text;
}

// LOGOWANIE
document.getElementById("loginForm")
.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    showMessage("Nie udało się zalogować. Sprawdź dane.");
    return;
  }

  window.location.href = "./panel.html";
});

// REJESTRACJA
document.getElementById("registerForm")
.addEventListener("submit", async (event) => {
  event.preventDefault();

  const displayName =
    document.getElementById("displayName").value.trim();

  const email =
    document.getElementById("newEmail").value;

  const password =
    document.getElementById("newPassword").value;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: displayName
      },
      emailRedirectTo: window.location.href
    }
  });

  if (error) {
    showMessage("Błąd rejestracji: " + error.message);
    return;
  }

  if (data.session) {
    window.location.href = "./panel.html";
  } else {
    showMessage(
      "Konto utworzone! Sprawdź pocztę i potwierdź adres e-mail."
    );
  }
});
