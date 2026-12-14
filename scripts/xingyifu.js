var url = ($request && $request.url) || "";
var method = String(($request && $request.method) || "").toUpperCase();
var headers = ($request && $request.headers) || {};

function getHeader(name) {
  var lower = name.toLowerCase();
  var keys = Object.keys(headers);
  for (var i = 0; i < keys.length; i++) {
    if (keys[i].toLowerCase() === lower) {
      return String(headers[keys[i]] || "");
    }
  }
  return "";
}

var reject404 = {
  response: {
    status: 404,
    headers: {},
    body: ""
  }
};

if (method !== "POST") {
  $done({});
} else if (/^https:\/\/gtqt\.postar\.cn\/gtqt-mht-api\/appAdvertApi\/(?:openAppAdvert|homePageAdvert)(?:\?.*)?/.test(url)) {
  $done(reject404);
} else if (/^https:\/\/ac1\.dcloud\.net\.cn\/app\/acs(?:\?.*)?/.test(url) && /^XYFPostar/.test(getHeader("User-Agent"))) {
  $done(reject404);
} else {
  $done({});
}
