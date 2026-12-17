import { WatchCard } from '../../../entities/watch'

export function NewGoods() {
  return (
    <section id="new" className="min-h-[1289px] bg-black px-5 pb-[150px] pt-[120px] max-lg:min-h-0 max-lg:py-16">
      <h2 className="text-center font-display text-[36px] font-bold uppercase leading-[1.2] max-sm:text-[28px]">Новые поступления</h2>
      <div className="mx-auto mt-[44px] h-px w-[120px] bg-white" />
      <div className="mx-auto mt-[81px] grid max-w-[1110px] grid-cols-4 gap-x-[23px] gap-y-10 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:max-w-[320px]">
        {Array.from({ length: 8 }, (_, index) => <WatchCard key={index} />)}
      </div>
    </section>
  )
}




