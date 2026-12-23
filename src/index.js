// holaroby.com es el dominio anterior de la marca: manda a morni.mx.
// Todo lo demás son los archivos de ./public.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "holaroby.com") {
      url.protocol = "https:";
      url.hostname = "morni.mx";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
