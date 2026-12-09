import { fail } from '@sveltejs/kit';
import { listItems, createItem, editItem } from '#lib/server/item';
import type { PageServerLoad } from './$types';
import type { Actions } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
  const items = await listItems({
    userId: locals.user!.id,
    done: false,
  });

  return {
    items: items.map((item) => ({
      ...item,
      _id: item._id.toString(),
    })),
  };
};

export const actions: Actions = {
  createItem: async ({ request, locals }) => {
    const formData = await request.formData();
    const text = formData.get('text')?.toString().trim();

    if (!text) {
      return fail(400, { text, missing: true });
    }

    await createItem(locals.user!.id, text)

    return { success: true };
  },

  toggleDone: async ({ request, locals }) => {
    const formData = await request.formData();
    const id = formData.get('id')?.toString();
    const done = formData.get('done') === 'true';

    if (!id) return fail(400, { missing: true });

    const ok = await editItem(locals.user!.id, id, { done });
    if (!ok) return fail(404, { notFound: true });

    return { success: true };
  },
};