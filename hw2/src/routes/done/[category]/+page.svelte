<script lang="ts">
  let { data } = $props();
</script>

<div class="max-w-xl mx-auto p-4">
  <div class="flex justify-between">
    <a href="/todos" class="text-sm hover:underline text-blue-400">
      Back to Todos
    </a>
    <h> {data.categoryName} </h>
  </div>
  <ul class="space-y-2 divide-y divide-black">
    {#each data.items as item (item._id)}
      <li class="flex gap-3 p-3">
        <p class="flex-1">
          {item.text}
        </p>
      </li>
    {/each}
  </ul>
</div>
