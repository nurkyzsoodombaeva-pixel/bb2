import { assetUrl } from '../../../shared/lib/asset-url'

export function Hero() {
  return (
    <section id="top" className="relative h-[810px] bg-cover bg-[center_42%] max-md:h-[620px] max-sm:h-[540px]" style={{ backgroundImage: `url("${assetUrl('hero.png')}")` }}>
      <div className="absolute inset-0 bg-[#0f0f0f]/50" />
      <div className="relative mx-auto flex h-full max-w-[1110px] flex-col items-center px-5">
        <div className="mt-[160px] flex h-[320px] w-[320px] flex-col items-center justify-center border-4 border-white max-sm:mt-20 max-sm:h-[250px] max-sm:w-[250px]">
          <span className="font-brand text-[64px] font-bold leading-none max-sm:text-[52px]">PORTEN</span>
          <span className="my-2 h-px w-[180px] bg-white" />
          <span className="font-sans text-[22px] uppercase max-sm:text-lg">санкт-петербург</span>
        </div>
        <p className="mt-[76px] max-w-[730px] text-center text-[16px] uppercase leading-[1.5] max-sm:mt-12 max-sm:text-[12px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus interdum purus, est tortor pulvinar ut in. Fringilla a diam enim sed justo, sed iaculis sagittis. Tortor id eu interdum nec ut iaculis. Penatibus ullamcorper ultricies morbi ipsum sem metus pharetra, mi. Tortor nibh magna feugiat id nunc, dui nisl viverra.
        </p>
      </div>
    </section>
  )
}



