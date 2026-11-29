import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat@1.46.5/dist/chat.bundle.es.js';

createChat({
  webhookUrl: 'https://agenticflows.tokencraze.org/webhook/5796dcc1-1aef-4584-a924-716c846b9547/chat',
  mode: 'window',
  loadPreviousSession: false,
  initialMessages: [
    'Hello! I can help with the JS-SEZ Playbook.',
    'Ask about zones, SETUP, incentives or staff passes.'
  ],
  i18n: {
    en: {
      title: 'JS-SEZ advisor',
      subtitle: 'A guide to the SMF JS-SEZ Playbook',
      getStarted: 'Start a new chat',
      inputPlaceholder: 'Ask a JS-SEZ question...'
    }
  }
});
