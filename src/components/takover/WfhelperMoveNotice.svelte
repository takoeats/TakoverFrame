<script lang="ts" context="module">
  // Module scope, so returning from the setup view does not show it again.
  let dismissed = false;
</script>

<script lang="ts">
  // Korean support now ships in WFHelper itself, so this build asks its users to
  // move there. Shown once per launch on purpose: a dismissal that sticks would
  // let people stay on a build that no longer gets updates.
  import ModalShell from "../ModalShell.svelte";
  import { locale } from "../../lib/i18n.js";

  const WFHELPER_RELEASES_URL = "https://github.com/SunlessDantes/WFHelper/releases/latest";

  const TEXT = {
    ko: {
      title: "WFHelper로 옮겨 주세요",
      body: [
        "한국어 지원(한국어 UI, 한국어 균열 보상 인식)이 WFHelper에 정식으로 들어갔습니다.",
        "TakoverFrame은 더 이상 업데이트되지 않으니 WFHelper를 설치해서 써 주세요. 그동안 써 주셔서 감사합니다!",
      ],
      download: "WFHelper 받기",
      close: "닫기",
    },
    en: {
      title: "Please move to WFHelper",
      body: [
        "Korean support (Korean UI and Korean relic reward OCR) is now part of WFHelper.",
        "TakoverFrame will not get further updates, so please install WFHelper instead. Thanks for using it!",
      ],
      download: "Get WFHelper",
      close: "Close",
    },
  };

  let open = !dismissed;
  $: text = $locale === "ko" ? TEXT.ko : TEXT.en;

  function close(): void {
    open = false;
    dismissed = true;
  }

  function download(): void {
    window.api?.openExternal?.(WFHELPER_RELEASES_URL);
  }
</script>

{#if open}
  <ModalShell ariaLabel={text.title} onClose={close}>
    <div class="detail-panel move-notice-panel" data-wfhelper-move-notice>
      <div class="detail-header">
        <div class="detail-title-area">
          <h2>{text.title}</h2>
        </div>
      </div>
      <div class="detail-body move-notice-body">
        {#each text.body as line}
          <p>{line}</p>
        {/each}
      </div>
      <div class="move-notice-footer">
        <button type="button" class="btn-success btn-sm" on:click={download}>{text.download}</button
        >
        <button type="button" class="btn-secondary btn-sm" on:click={close}>{text.close}</button>
      </div>
    </div>
  </ModalShell>
{/if}

<style>
  .move-notice-panel {
    max-width: 32rem;
    width: min(32rem, 92vw);
  }
  .move-notice-body {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    font-size: 0.95rem;
    line-height: 1.55;
    color: var(--text-secondary);
  }
  .move-notice-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0 1rem 1rem;
  }
</style>
