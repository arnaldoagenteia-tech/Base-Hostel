export const onRequestGet = async (context: {
  request: Request;
  next: () => Promise<Response>;
}): Promise<Response> => {
  const url = new URL(context.request.url);
  if (url.pathname === '/o-que-fazer/') {
    url.pathname = '/o-que-fazer';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
};
