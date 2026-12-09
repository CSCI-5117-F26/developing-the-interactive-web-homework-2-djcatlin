import { fail } from '@sveltejs/kit';
import { listItems, createItem, editItem } from '#lib/server/db';
import type { PageServerLoad } from './$types';
import type { Actions } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
  const items = await listItems({
    userId: locals.user!.id,
    done: false,
    categoryId: params.category,
  });

  return {
    categoryName: params.name,
    items: items.map((item) => ({
      ...item,
      _id: item._id.toString(),
    })),
  };
};