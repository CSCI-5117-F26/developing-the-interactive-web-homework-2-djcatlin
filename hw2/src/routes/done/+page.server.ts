import { fail } from '@sveltejs/kit';
import { listItems, createItem } from '#lib/server/item';
import type { PageServerLoad } from './$types';
import type { Actions } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
  const items = await listItems({
    userId: locals.user!.id,
    done: true,
  });

  return {
    items: items.map((item) => ({
      ...item,
      _id: item._id.toString(),
    })),
  };
};