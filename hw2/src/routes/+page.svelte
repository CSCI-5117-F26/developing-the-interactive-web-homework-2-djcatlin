<!-- // https://better-auth.com/docs/integrations/svelte-kit Code here, for testing auth only-->
<script lang="ts">
  import { authClient } from "#lib/client.js";
  const session = authClient.useSession();
</script>

<div>
  {#if $session.data}
    <div>
      <p>
        {$session.data.user.name}
      </p>
      <button
        on:click={async () => {
          await authClient.signOut();
        }}
      >
        Sign Out
      </button>
    </div>
  {:else}
    <button
      on:click={async () => {
        await authClient.signIn.social({
          provider: "github",
        });
      }}
    >
      Continue with GitHub
    </button>
  {/if}
</div>
