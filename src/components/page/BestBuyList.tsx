'use client'

import { usePathname } from 'next/navigation'

import { bestBuy } from '@/constants/meta'
import { path } from '@/constants/path'
import type { BestBuy } from '@/services/bestBuy'

import { Heading } from '../ui/Heading'

import { BestBuyDetailDialog } from './BestBuyDetailDialog'

import type { MouseEvent } from 'react'

type Props = {
  bestBuys: BestBuy[]
}

export function BestBuyList({ bestBuys }: Props) {
  // ダイアログの開閉は URL から決める。こうするとブラウザの戻る・進むでそのまま開閉できる
  const pathname = usePathname()
  const selected = bestBuys.find((item) => path.bestBuyItem(item.slug) === pathname)

  // ダイアログはインターセプトルートでサーバー描画していたが、本番（Vercel）でだけ描画に失敗して
  // 開かなかった。一覧は全件のデータを持っているので、サーバーを介さずクライアントで開く。
  // next/link だと遷移とプリフェッチでサーバーに問い合わせるため、URL は history で書き換える
  const onClickItem = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    // 新しいタブで開くなどの操作は、ブラウザ標準の動きに任せて詳細ページを開かせる
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return
    }

    e.preventDefault()
    window.history.pushState(null, '', href)
  }

  // 開くときに履歴を 1 つ積んでいるので、閉じるときは戻る。積み直すと戻るボタンでダイアログが再び開いてしまう
  const onCloseDialog = () => {
    window.history.back()
  }

  return (
    <>
      <Heading visuallyHidden>{bestBuy.siteName}</Heading>

      <div className="flex flex-wrap gap-4">
        {bestBuys.map((item, i) => {
          const href = path.bestBuyItem(item.slug)

          return (
            <article key={i} className="w-full sm:w-best-buy-half">
              <a
                href={href}
                className="group relative block w-full rounded-2xl bg-grey-bestbuy pt-[100%]"
                onClick={(e) => onClickItem(e, href)}
              >
                <img
                  className="absolute inset-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-105"
                  src={item.image}
                  alt={item.alt}
                  width="90%"
                  height="auto"
                />

                <p className="absolute bottom-4 left-0 z-20 bg-white/70 px-4 py-2 text-sm">{item.title}</p>
              </a>
            </article>
          )
        })}
      </div>

      {selected && <BestBuyDetailDialog bestBuy={selected} onClose={onCloseDialog} />}
    </>
  )
}
