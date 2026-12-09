<script lang="ts">
  let { error } = $props();
</script>

{#if error.status === 404}
  <a href="/todos" class="p-2 border rounded hover:bg-gray-50">Todos</a>
{/if}

<h1>{error.status}{error.message}</h1>
