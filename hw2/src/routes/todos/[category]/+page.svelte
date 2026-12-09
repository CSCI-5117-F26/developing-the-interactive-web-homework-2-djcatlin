<script lang="ts">
  import { enhance } from "$app/forms";

  let { data, form } = $props();
</script>

<div class="max-w-xl mx-auto p-4">
  <div class="flex justify-between">
    <a href="/done" class="text-sm hover:underline text-blue-400">
      See Done Todos
    </a>
    <h> {data.categoryName} </h>
  </div>
  <form
    method="POST"
    action="?/createItem"
    use:enhance
    class="flex gap-2 justify-center"
  >
    <input
      class="outline rounded-sm"
      name="text"
      value={form?.text ?? ""}
      required
    />
    <button class="p-2 border rounded hover:bg-gray-50">Add Todo</button>
  </form>

  <ul class="space-y-2 divide-y divide-black">
    {#each data.items as item (item._id)}
      <li class="flex gap-3 p-3">
        <form
          method="POST"
          action="?/toggleDone"
          use:enhance
          class="flex items-center"
        >
          <input type="hidden" name="id" value={item._id} />
          <input type="hidden" name="done" value="true" />
          <input
            type="checkbox"
            class="h-5 w-5"
            onchange={(e) => e.currentTarget.form?.requestSubmit()}
          />
        </form>

        <a href="todo/{item._id}" class="flex-1 hover:underline">
          {item.text}
        </a>
      </li>
    {/each}
  </ul>
</div>
