import { error, fail } from '@sveltejs/kit';
import { getItem, editItem } from '#lib/server/item';
import type { PageServerLoad, Actions } from '../$types';

export const load: PageServerLoad = async ({ params, locals }) => {
  const item = await getItem(locals.user!.id, params.id);
  if (!item) error(404, 'Item not found');

  return {
    item: {
      _id: item._id.toString(),
      text: item.text,
      done: item.done,
      createdAt: item.createdAt,
    },
  };
};

export const actions: Actions = {
  toggleDone: async ({ request, params, locals }) => {
    const formData = await request.formData();
    const done = formData.get('done') === 'true';

    const ok = await editItem(locals.user!.id, params.id, { done });
    if (!ok) return fail(404, { notFound: true });

    return { success: true };
  },

  editItem: async ({ request, params, locals }) => {
    const formData = await request.formData();
    const text = formData.get('text')?.toString().trim();

    if (!text) return fail(400, { text, missing: true });

    const ok = await editItem(locals.user!.id, params.id, { text });
    if (!ok) return fail(404, { notFound: true });

    return { success: true };
  },
};