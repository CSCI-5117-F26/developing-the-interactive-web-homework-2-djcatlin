<!-- // https://better-auth.com/docs/integrations/svelte-kit-->
<script lang="ts">
  import { authClient } from "#lib/client.ts";
  const session = authClient.useSession();
</script>

<div class="flex flex-col max-w-xl mx-auto gap-2 p-4">
  {#if $session.data}
    <p>
      {$session.data.user.name}
    </p>

    <a href="/todos" class="p-2 border rounded hover:bg-gray-50">Todos</a>
    <button
      class="p-2 border rounded hover:bg-gray-50"
      onclick={async () => {
        await authClient.signOut();
      }}
    >
      Sign Out
    </button>
  {:else}
    <button
      class="p-2 border rounded hover:bg-gray-50"
      onclick={async () => {
        await authClient.signIn.social({
          provider: "github",
        });
      }}
    >
      Continue with GitHub
    </button>
  {/if}
</div>
