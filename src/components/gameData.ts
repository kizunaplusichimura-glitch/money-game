export type Item = {
  emoji: string;
  name: string;
  price: number;
};

// 商品プール（名前とアイコンのみ。値段は毎回ランダム生成）
const itemPool = [
  { emoji: "🍬", name: "あめ" },
  { emoji: "🍪", name: "クッキー" },
  { emoji: "✏️", name: "えんぴつ" },
  { emoji: "🧃", name: "ジュース" },
  { emoji: "🍘", name: "おせんべい" },
  { emoji: "🍎", name: "りんご" },
  { emoji: "🍌", name: "バナナ" },
  { emoji: "🖍️", name: "クレヨン" },
  { emoji: "📓", name: "ノート" },
  { emoji: "🍙", name: "おにぎり" },
  { emoji: "🧸", name: "ぬいぐるみ" },
  { emoji: "📖", name: "えほん" },
  { emoji: "🎨", name: "えのぐセット" },
  { emoji: "⚽", name: "ボール" },
  { emoji: "🍰", name: "ケーキ" },
  { emoji: "🍩", name: "ドーナツ" },
  { emoji: "🍡", name: "おだんご" },
  { emoji: "🥤", name: "のみもの" },
  { emoji: "🎈", name: "ふうせん" },
  { emoji: "🖊️", name: "ペン" },
  { emoji: "📎", name: "クリップ" },
  { emoji: "🧢", name: "ぼうし" },
  { emoji: "👟", name: "くつ" },
  { emoji: "🎀", name: "リボン" },
  { emoji: "🌻", name: "おはな" },
  { emoji: "🍇", name: "ぶどう" },
  { emoji: "🍊", name: "みかん" },
  { emoji: "🥕", name: "にんじん" },
  { emoji: "🌽", name: "とうもろこし" },
  { emoji: "🍦", name: "アイス" },
  { emoji: "🧁", name: "カップケーキ" },
  { emoji: "🥐", name: "パン" },
  { emoji: "🎪", name: "サーカスのチケット" },
  { emoji: "🪁", name: "たこ" },
  { emoji: "🖍️", name: "いろえんぴつ" },
  { emoji: "📐", name: "じょうぎ" },
  { emoji: "🧩", name: "パズル" },
  { emoji: "🪀", name: "おもちゃ" },
  { emoji: "🎺", name: "ラッパ" },
  { emoji: "🥁", name: "たいこ" },
];

// レベルごとの値段生成ルール
// レベル1: コイン1枚で払える金額 (1, 5, 10, 50, 100, 500)
// レベル2: 2〜3枚のコインの組み合わせ (11〜200)
// レベル3: 大きめの金額 (200〜999)
function generatePrice(level: number): number {
  switch (level) {
    case 1: {
      const singleCoins = [1, 5, 10, 50, 100, 500];
      return singleCoins[Math.floor(Math.random() * singleCoins.length)];
    }
    case 2: {
      // 10の倍数 + 端数で2〜3枚必要な金額
      const tens = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 150, 200];
      const extras = [0, 1, 5, 6];
      return pickRandom(tens) + pickRandom(extras);
    }
    case 3: {
      // 50刻みで 200〜950
      const base = (Math.floor(Math.random() * 16) + 4) * 50; // 200〜1000
      const extra = pickRandom([0, 0, 0, 5, 10, 50]);
      return Math.min(base + extra, 999);
    }
    default:
      return 100;
  }
}

/** 毎回ランダムな商品と値段を生成 */
export function generateItem(level: number, usedNames: string[]): Item {
  const available = itemPool.filter((i) => !usedNames.includes(i.name));
  const pool = available.length > 0 ? available : itemPool;
  const base = pickRandom(pool);
  return {
    emoji: base.emoji,
    name: base.name,
    price: generatePrice(level),
  };
}

export const QUESTIONS_PER_LEVEL = 5;
export const MAX_LEVEL = 3;

export const praises = ["すごい！", "やったね！", "ばっちり！", "かんぺき！", "さすが！", "えらい！", "じょうず！"];
export const encouragements = ["おしい！", "もうすこし！", "がんばれ！", "だいじょうぶ！"];
export const correctEmojis = ["🎉", "🌟", "✨", "🥳", "👏"];

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
