var method = String(($request && $request.method) || "").toUpperCase();

if (method === "POST") {
  $done({
    response: {
      status: 404,
      headers: {},
      body: ""
    }
  });
} else {
  $done({});
}
