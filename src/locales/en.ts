const en = {
  common: {
    save: "Save",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    add: "Add",
    back: "Back",
  },

  navigation: {
    workspace: "Workspace",
    dashboard: "Dashboard",
    medication: "Medications",
    print: "Print",
    profile: "Profile",
    settings: "Settings",
  },

  auth: {
    login: "Sign in",
    register: "Create account",
    logout: "Sign out",
    email: "Email address",
    password: "Password",
    forgotPassword: "Forgot password?",
    showPassword: "Show password",
    hidePassword: "Hide password",
    noAccount: "Don't have an account?",
    confirmPassword: "Confirm password",
    passwordMismatch: "Passwords do not match",
    alreadyHaveAccount: "Already have an account?",

    preview:
      "Preview only. Sign-in and registration are not active yet.",

passwordRules: {
  length: "Length / minimum",
  letter: "At least one uppercase letter (A-Z)",
  digit: "At least one number (0-9)",
  symbol: "At least one special character (! @ # $ %)",
  englishOnly: "English letters, numbers and ASCII symbols only",
  email: "No 3-character sequences from your email",
},
  },
};

export type Translations = typeof en;

export default en;