<template>
  <div
    data-testid="sales-contact"
    class="mb-1 rounded-4 bg-surface-blue-1 px-2 py-1.5 text-xs text-ink-gray-6"
  >
    <p class="mb-1 font-medium text-ink-gray-8">{{ t`For sales` }}</p>
    <a
      :href="contact.whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="flex items-center gap-1.5 py-0.5 hover:text-ink-blue-link"
    >
      <span class="lucide-message-circle size-3.5 shrink-0" aria-hidden="true" />
      <span class="truncate">{{ t`WhatsApp` }} {{ contact.whatsapp }}</span>
    </a>
    <a
      :href="`mailto:${contact.email}`"
      class="flex items-center gap-1.5 py-0.5 hover:text-ink-blue-link"
    >
      <span class="lucide-mail size-3.5 shrink-0" aria-hidden="true" />
      <span class="truncate">{{ contact.email }}</span>
    </a>
  </div>
</template>
<script setup lang="ts">
import { t } from 'fyo';
import { SALES_CONTACT as contact } from './brand';
</script>
