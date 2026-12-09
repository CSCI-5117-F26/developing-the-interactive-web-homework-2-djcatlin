<script lang="ts">
  import { enhance } from "$app/forms";

  let { data, form } = $props();
</script>

<div class="max-w-xl mx-auto">
  <a href="/todos" class="text-sm hover:underline text-blue-400">
    Back to Todos
  </a>

  <div class="flex gap-2">
    <form method="POST" action="?/editItem">
      <input
        name="text"
        value={form?.text ?? data.item.text}
        required
        class="outline rounded-sm"
      />
      <button class="p-2 border rounded hover:bg-gray-50"> Save </button>
    </form>

    <form method="POST" action="?/toggleDone" use:enhance>
      <input
        type="hidden"
        name="done"
        value={data.item.done ? "false" : "true"}
      />
      <button class="p-2 border rounded hover:bg-gray-50">
        {data.item.done ? "Mark as not done" : "Mark as done"}
      </button>
    </form>
  </div>
</div>
