
export async function sendOtp(email: string) {
  return await fetch('/api/auth/forgetpassword', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
}
