import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'

const server = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, watch: null } })
const { normalizeGameConfig: normalize, DEFAULT_GAME_CONFIG } =
  await server.ssrLoadModule('/gameConfig.ts').finally(() => server.close())

test('invalid inputs restore defaults', () => {
  assert.deepEqual(normalize({ playerCount: NaN, categories: [' '], voteMode: '?', difficulty: '?' }), DEFAULT_GAME_CONFIG)
})
test('player, impostor and clock limits', () => {
  for (const [players, seconds, expected] of [[1, 0, [3,2,15]], [8.9, 999, [8,3,180]]]) {
    const c = normalize({playerCount: players, impostorCount: 20, timerSeconds: seconds})
    assert.deepEqual([c.playerCount, c.impostorCount, c.timerSeconds], expected)
  }
})
test('private voting and categories survive normalization without sharing state', () => {
  const source = { voteMode: 'INDIVIDUAL', categories: [' A ', 'A', 'B'], timerEnabled: false }
  const c = normalize(source)
  assert.deepEqual(c.categories, ['A','B'])
  assert.equal(c.voteMode, 'INDIVIDUAL')
  assert.equal(c.timerEnabled, false)
  assert.equal(source.categories.length, 3)
})
