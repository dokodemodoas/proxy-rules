var url = ($request && $request.url) || "";
var path = url.split("?")[0];

try {
  var obj = JSON.parse($response.body);
  var modified = false;
  if (
    /\/cardniu-operation-ws\/api\/home-card\/query-loan-card$/.test(path) ||
    /\/cardniu-operation-ws\/api\/tutorial\/queryTutorials$/.test(path)
  ) {
    obj.data = [];
    modified = true;
  } else if (/\/cardniu-operation-ws\/api\/terminal\/resource$/.test(path)) {
    if (Array.isArray(obj.data)) {
      obj.data = obj.data.filter(function (item) {
        return !(item && (item.resourceName === "借钱" || item.resourceName === "日历"));
      });
      modified = true;
    }
  }
  $done(modified ? { body: JSON.stringify(obj) } : {});
} catch (e) {
  $done({});
}
