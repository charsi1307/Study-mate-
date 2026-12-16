export async function onRequest({ request }) {
  const url = new URL(request.url);
  const target = "https://study-mate-9th.onrender.com" + url.pathname + url.search;
  return fetch(new Request(target, request));
}
