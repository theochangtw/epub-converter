export async function onRequest(context) {
  const BASIC_USER = context.env.BASIC_USER;
  const BASIC_PASS = context.env.BASIC_PASS;

  // 若未設定環境變數，預設拒絕存取避免誤開放
  if (!BASIC_USER || !BASIC_PASS) {
    return new Response("Access not configured", { status: 401 });
  }

  const auth = context.request.headers.get("Authorization");
  if (auth) {
    const [scheme, encoded] = auth.split(" ");
    if (scheme === "Basic" && encoded) {
      const [user, pass] = atob(encoded).split(":");
      if (user === BASIC_USER && pass === BASIC_PASS) {
        return context.next();
      }
    }
  }

  return new Response("Unauthorized", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Private Tool"',
    },
  });
}
