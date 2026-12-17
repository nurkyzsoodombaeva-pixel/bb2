import { assetUrl } from '../../../shared/lib/asset-url'

export function Brands() {
  return (
    <section className="h-[362px] bg-[#0f0f0f] px-5 pt-[60px] max-md:h-auto max-md:py-14">
      <h2 className="text-center font-display text-[36px] font-bold uppercase max-sm:text-[28px]">Наши бренды</h2>
      <div className="mx-auto mt-[45px] h-px w-[120px] bg-white" />
      <div className="mx-auto mt-[40px] grid max-w-[1110px] grid-cols-4 gap-[30px] max-md:grid-cols-2 max-sm:grid-cols-1">
        {[0, 1, 2, 3].map((brand) => (
          <div key={brand} className="flex h-[94px] items-center justify-center">
            <img src={assetUrl('brand.png')} alt="Coco Fine Jewelry" className="max-h-full w-full object-contain" />
          </div>
        ))}
      </div>
    </section>
  )
}



