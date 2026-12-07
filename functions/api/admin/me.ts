import { jsonResponse, type AdminContext } from '../../_lib/types';

export const onRequestGet = async (context: AdminContext): Promise<Response> => {
  return jsonResponse({ email: context.data.email ?? null }, 200);
};
