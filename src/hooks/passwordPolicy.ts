import { ValidationError, type CollectionBeforeValidateHook } from "payload";

const MIN_PASSWORD_LENGTH = 12;

/** Returns a human-readable problem, or null when the password is acceptable. */
function passwordProblem(password: string, email?: string | null): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  if (password.length > 128) return "Use at most 128 characters.";
  const classes = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(password)).length;
  if (classes < 3) return "Mix at least three of: lowercase, uppercase, numbers, symbols.";
  const local = email?.split("@")[0]?.toLowerCase();
  if (local && local.length >= 4 && password.toLowerCase().includes(local))
    return "Do not include your email name in the password.";
  if (/^(.)\1+$/.test(password) || /password|qwerty|123456|crackwits/i.test(password))
    return "That password is too easy to guess.";
  return null;
}

/** Enforces the policy whenever a password is set through create/update. */
export const enforcePasswordPolicy: CollectionBeforeValidateHook = ({ data }) => {
  const password = (data as { password?: unknown } | undefined)?.password;
  if (typeof password !== "string" || password === "") return data;
  const problem = passwordProblem(password, (data as { email?: string }).email);
  if (problem) throw new ValidationError({ errors: [{ message: problem, path: "password" }] });
  return data;
};
