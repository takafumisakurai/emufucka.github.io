import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../javascripts/ai-referral.js', import.meta.url), 'utf8');

function load(referrer, search = '', layer = [], times = 1) {
  const window = { location: { search }, adobeDataLayer: layer };
  const context = vm.createContext({ window, document: { referrer }, URL, URLSearchParams });
  for (let i = 0; i < times; i++) vm.runInContext(source, context);
  return window;
}

test('参照元ホストを正規化し、検索語とURLを渡さず、既存のイベントを保持する', () => {
  for (const [host, provider] of [
    ['WWW.ChatGPT.Com.', 'chatgpt'], ['chat.openai.com', 'chatgpt'],
    ['www.perplexity.ai', 'perplexity'], ['claude.ai', 'claude'],
    ['gemini.google.com', 'gemini'], ['copilot.microsoft.com', 'copilot'],
    ['chat.deepseek.com', 'deepseek'], ['grok.com', 'grok']
  ]) {
    const app = load('https://' + host + '/private?q=secret', '?utm_source=perplexity', [{ event: 'prior' }], 2);
    assert.deepEqual(JSON.parse(JSON.stringify(app.adobeDataLayer)), [
      { event: 'prior' },
      { event: 'emufucka.aiReferral', emufucka: { ai: { provider, method: 'referrer' } } }
    ]);
  }
});

test('参照元のない訪問だけ、既知の utm_source で補う', () => {
  for (const value of ['ChatGPT.com', 'chatgpt', 'chatgpt%2ecom', 'perplexity', 'perplexity.ai']) {
    const app = load('', '?utm_source=' + value + '&email=private');
    assert.equal(app.emufuckaAIReferral.provider, value.startsWith('perplexity') ? 'perplexity' : 'chatgpt');
    assert.equal(app.emufuckaAIReferral.method, 'utm_source');
    assert.ok(!JSON.stringify(app.adobeDataLayer).includes('private'));
  }
});

test('一般検索、サイト内移動、類似ドメイン、不正URLを除外する', () => {
  for (const ref of [
    'https://google.com/search?q=chatgpt.com', 'https://www.google.co.jp/',
    'https://www.emufucka.com/', 'https://chatgpt.com.other.example/',
    'https://notclaude.ai/', 'https://other.example/chatgpt.com',
    'https://chatgpt.com@other.example/', 'https://user@chatgpt.com/',
    'https://random.chatgpt.com/', 'ftp://chatgpt.com/', 'not a URL'
  ]) {
    const app = load(ref, '?utm_source=chatgpt.com');
    assert.equal(app.emufuckaAIReferral, undefined);
    assert.deepEqual(app.adobeDataLayer, []);
  }
  for (const search of ['', '?utm_source=constructor', '?utm_source=chatgpt.com.xyz',
    '?utm_source=chatgpt.com&utm_source=claude.ai', '?next=utm_source=chatgpt.com']) {
    assert.equal(load('', search).emufuckaAIReferral, undefined);
  }
});

test('既存のページビューだけに分類を設定し、既存の変数や計測処理を変更しない', () => {
  const app = load('https://claude.ai/');
  const noSend = () => assert.fail('新しいヒットを送信してはいけません');
  const tracker = { t: noSend, tl: noSend, doPlugins: noSend, contextData: { existing: '1' } };
  app.emufuckaAIReferral.setVariables(tracker);
  assert.deepEqual(tracker.contextData, {
    existing: '1', 'emufucka.ai.provider': 'claude', 'emufucka.ai.method': 'referrer'
  });
  assert.equal(tracker.doPlugins, noSend);
  assert.equal(tracker.t, noSend);
  const link = { linkType: 'e' };
  app.emufuckaAIReferral.setVariables(link);
  assert.equal(link.contextData, undefined);
});

test('データレイヤーが未定義・書込不可でも Tags から値を取得できる', () => {
  for (const layer of [null, Object.freeze([]), {}]) {
    const app = load('', '?utm_source=chatgpt.com', layer);
    assert.equal(app.emufuckaAIReferral.provider, 'chatgpt');
    const s = {};
    app.emufuckaAIReferral.setVariables(s);
    assert.equal(s.contextData['emufucka.ai.method'], 'utm_source');
  }
});
