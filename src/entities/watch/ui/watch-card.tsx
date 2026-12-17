import { assetUrl } from '../../../shared/lib/asset-url'

const watchDescription = 'Louis XVI ATHOS'

export function WatchCard() {
  return (
    <article className="min-w-0 text-white">
      <div className="flex h-[325px] items-center justify-center bg-porten-card hover:-translate-y-[30px] duration-300">
        <img src={assetUrl('watch.png')} alt="Часы Louis XVI ATHOS" className="h-[214px] w-[200px] max-w-full object-contain" />
      </div>
      <h3 className="mt-[25px] font-display text-[18px] leading-6">{watchDescription}</h3>
      <p className="mt-[10px] font-display text-[16px] font-bold text-porten-light">165 000 руб.</p>
    </article>
  )
}





