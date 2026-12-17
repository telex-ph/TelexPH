// Signup error text
function subscribeErrorMessage(status, data) {
  if (status === 400) return data?.error || "A valid email is required.";
  if (status === 429) return data?.message || "Too many requests. Please try again later.";
  return "Something went wrong. Please try again.";
}
export {
  subscribeErrorMessage
};
