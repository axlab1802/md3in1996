import { HardwareSpec, Game, Module, PageContent, ThirdParty } from './types';

export const SPECS: HardwareSpec[] = [
  { component: 'CPU', detail: 'デュアル PowerPC 603e @ 133MHz【暴力的二刀流】', subDetail: '+ Motorola 68030 (I/O・サウンド制御に専念する職人CPU)' },
  { component: 'グラフィックス', detail: 'SEGA VGE-Pro ── 200万ポリゴンの暴風', subDetail: 'テクスチャ＆ライティング完全対応。PSが泣く。' },
  { component: 'メモリ', detail: '24MB 統合アーキテクチャ【贅沢の極み】', subDetail: '16MB メイン / 8MB ビデオ / 2MB 音声。足りないとは言わせない。' },
  { component: '音源', detail: 'YAMAHA YM-Σ ── 魂を震わす12ch', subDetail: '6-OP FM + 4ch PCM。耳が幸せすぎて戻れなくなる。' },
  { component: 'ストレージ', detail: 'カートリッジ (MD完全互換)', subDetail: 'CD/DVD/HDD拡張可。ロード時間？何それ美味しいの？' },
  { component: 'I/O', detail: 'USB 1.0 × 4 ── 1996年に！！', subDetail: '高速Tower Linkバス搭載。未来から来たとしか思えない。' },
  { component: 'OS', detail: 'SegaOS "Katana" v0.9 ── 刀の如く鋭く' },
];

export const GAMES: Game[] = [
  // Launch
  {
    id: 'g1',
    title: 'VIRTUA FIGHTER 3 Remix',
    releaseDate: '1996.12.12',
    genre: '格闘',
    media: 'カートリッジ (64MB)',
    imageUrl: '/images/games/vf3.png',
    description: 'アーケード最強がVGE-Proの光で覚醒。お前の拳が、家で火を噴く。',
    isLaunch: true,
    publisher: 'SEGA AM2'
  },
  {
    id: 'g2',
    title: 'SONIC WORLD CIRCUIT',
    releaseDate: '1996.12.12',
    genre: 'レース',
    media: 'カートリッジ',
    imageUrl: '/images/games/sonic.png',
    description: '音速のハリネズミが7ゾーンをぶち抜く。4人対戦で友情崩壊確定。',
    isLaunch: true,
    isNetCompatible: true,
    publisher: 'SEGA Sonic Team'
  },
  {
    id: 'g3',
    title: 'MEGA RALLY CHAMPIONSHIP',
    releaseDate: '1996.12.12',
    genre: 'レース',
    media: 'カートリッジ',
    imageUrl: '/images/games/rally.png',
    description: '泥を被れ。雪を切り裂け。砂利を巻き上げろ。物理演算が本気で暴れる。',
    isLaunch: true,
    publisher: 'SEGA AM3'
  },
  {
    id: 'g4',
    title: 'LAST BRONX MD3',
    releaseDate: '1996.12.12',
    genre: '格闘',
    media: 'カートリッジ',
    imageUrl: '/images/games/lastbronx.png',
    description: '鉄パイプ・ヌンチャク・日本刀──60fpsで叩き込め。',
    isLaunch: true,
    publisher: 'SEGA AM3'
  },
  {
    id: 'g5',
    title: 'NFL 2K',
    releaseDate: '1996.12.12',
    genre: 'スポーツ',
    media: 'カートリッジ',
    imageUrl: '/images/games/nfl.png',
    description: 'アメフトの衝撃をMD3のパワーで完全再現。TVが揺れる臨場感。',
    isLaunch: true,
    publisher: 'SEGA Sports'
  },
  // 1997
  {
    id: 'g6',
    title: 'FIGHTERS MEGAMIX 2',
    releaseDate: '1997年春',
    genre: '格闘',
    media: 'CD-ROM',
    imageUrl: '/images/games/megamix.png',
    description: 'セガ全キャラ総出撃の狂宴。DVD/CDユニット必須だが、買う価値しかない。',
    isLaunch: false,
    publisher: 'SEGA AM2'
  },
  {
    id: 'g7',
    title: 'SHENMUE: PROLOGUE',
    releaseDate: '1997年冬',
    genre: 'FREE (Full Reactive Eyes Ent.)',
    media: 'HDD必須',
    imageUrl: '/images/games/shenmue.png',
    description: '鈴木裕が人生を賭けた超大作、ここに序章。HDD必須──覚悟して買え。',
    isLaunch: false,
    isHddCompatible: true,
    publisher: 'SEGA AM2'
  },
  {
    id: 'g8',
    title: 'VIRTUAL ON: CYBER TROOPERS',
    releaseDate: '1997年夏',
    genre: 'アクションシュート',
    media: 'カートリッジ',
    imageUrl: '/images/games/von.png',
    description: 'Get Ready!! ツインスティックを握れ。お前がバーチャロイドだ。',
    isLaunch: false,
    isNetCompatible: true,
    publisher: 'SEGA AM3'
  }
];

export const MODULES: Module[] = [
  {
    id: 'base',
    name: 'MEGA DRIVE 3【本体】',
    type: 'base',
    price: '$299',
    description: 'これが核だ。デュアルPowerPCが心臓部で暴れる。',
    specs: ['PowerPC 603e x2', 'VGE-Pro搭載', 'カートリッジ即起動'],
  },
  {
    id: 'dvd',
    name: 'MD3-DVD UNIT【映像革命】',
    type: 'addon-bottom',
    price: '$199',
    description: 'ゲームも映画もこの1台。下に積め、世界が広がる。',
    specs: ['MPEG-2デコーダー', '4.7GB大容量', 'Dolby Digital出力'],
  },
  {
    id: 'hdd',
    name: 'GIGA-DRIVE【2GBの野望】',
    type: 'addon-side',
    price: '$149',
    description: '1996年にDLC!? 2GBに夢と追加データを詰め込め。',
    specs: ['2GB容量', '高速IDE', 'デモ入り出荷'],
  },
  {
    id: 'sound',
    name: 'SOUND BLASTER LINK【耳が壊れる】',
    type: 'card',
    price: '$79',
    description: 'ウェーブテーブル＋3D空間。鳴りすぎて近所迷惑。',
    specs: ['MIDI In/Out', 'デジタル光出力', '3D空間オーディオ'],
  },
  {
    id: 'gpu',
    name: 'VGE-BOOSTER 32【限界突破】',
    type: 'addon-top',
    price: '$129',
    description: '本体だけで充分速いのに、更にブーストする狂気。',
    specs: ['4MB追加VRAM', 'アンチエイリアス', 'テクスチャフィルタ'],
  }
];

export const THIRD_PARTY: ThirdParty[] = [
  { name: 'CAPCOM', region: '日本', comment: '"バイオ2、MD3で作ってます。VGE-Proの影が怖すぎて開発者が泣いた。マジで。"' },
  { name: 'NAMCO', region: '日本', comment: '"鉄拳をMD3に持っていく。このハード、うちのアーケード基板より速いんだが？"' },
  { name: 'ELECTRONIC ARTS', region: '米国', comment: '"FIFA 97はMD3が最速・最美。他機種版は比較しないでくれ。恥ずかしいから。"' },
  { name: 'id SOFTWARE', region: '米国', comment: '"QuakeをMD3に移植した。3日で動いた。嘘じゃない。OpenGLサポート最高。"' },
  { name: 'TREASURE', region: '日本', comment: '"2Dは死んだ？──ふざけるな。YM-Sigmaと俺たちで証明してやる。"' },
];

export const UI: PageContent = {
  hero: {
    title: 'MEGA DRIVE 3',
    subtitle: 'アーケードを家に連れてきた。ソニーに用はない。',
    welcomeMessage: 'ようこそ。ここは「次世代」を過去にする場所だ。MEGA DRIVE 3──セガが本気で作った、性能も拡張性もぶっ飛んだ怪物マシン。スペックを見れば分かる。これが1996年の答えだ。',
  },
  footer: {
    disclaimer: '© 1996-1998 SEGA ENTERPRISES, LTD. ALL RIGHTS RESERVED. "MEGA DRIVE" IS A REGISTERED TRADEMARK.',
    contact: 'お問い合わせ（苦情以外）: pr_dept@sega.co.jp',
  },
  hardware: {
    title: 'システムアーキテクチャ【狂気の設計図】',
    quote: '"他社が1個のCPUで悩んでいる間に、我々は3個載せた。反省はしていない。"',
  },
  tower: {
    title: 'TOWER SYSTEM 2.0 ── 積め。もっと積め。',
    diagnostic: `> BIOS v1.02 CHECK... OK
> 拡張バス検出中...
> 異常なし。限界なし。`,
  },
  devzone: {
    title: '開発者秘密基地【NDA必読】',
    warning: '一般人立入禁止。ここから先はコードで語れ。',
    codeSnippet: `// MD3 VGE-Pro Lighting API v0.9
// ハードウェアT&Lが全部やる。CPUは寝てていい。
void set_light_source(int id, Vector3 pos, Color c) {
    VGE_REG->LIGHT[id].POS.x = pos.x;
    VGE_REG->LIGHT[id].POS.y = pos.y;
    VGE_REG->LIGHT[id].POS.z = pos.z;
    VGE_REG->LIGHT[id].COLOR = c.packed;
    asm("vge_exec_light %0" : : "r"(id)); // 一行で光る。以上。
}`,
  },
  sound: {
    title: 'YM-Σ ── 魂のサウンドシステム',
    trackList: ['DEMO_01: FM音源の咆哮（技術デモ）', 'DEMO_02: PCMが街を駆ける（Urban Mix）', 'DEMO_03: 12ch全開オーケストラ ── 涙腺崩壊注意'],
  },
};