import { assetUrl } from '../../../shared/lib/asset-url'
import { WatchCard } from '../../../entities/watch'

function Divider({ className = '' }: { className?: string }) {
  return <img src={assetUrl('line-2.svg')} alt="" className={`h-px w-[120px] ${className}`} />
}

export function SeasonCollections() {
  return (
    <>
      <section className="grid grid-cols-[963.01fr_956.99fr] max-lg:grid-cols-1">
        <div className="flex h-[730px] flex-col items-center bg-black pt-[93px] max-[900px]:h-auto max-[900px]:px-5 max-[900px]:py-16">
          <h2 className="font-display text-[36px] font-bold uppercase leading-[1.1] max-sm:text-[28px]">Сезон 2020/21</h2>
          <Divider className="mt-[26px] w-[111px]" />
          <div className="mt-[69px] grid w-full max-w-[829px] grid-cols-3 justify-around gap-[6.5%] px-5 xl:px-0 max-[900px]:grid-cols-2 max-[900px]:gap-8">
            {[0, 1, 2].map((item) => <WatchCard key={item} />)}
          </div>
        </div>
        <div className="relative flex h-[730px] items-end justify-center bg-cover bg-center pb-[100px] max-md:h-[540px]" style={{ backgroundImage: `url("${assetUrl('collection-new.png')}")` }}>
          <div className="absolute inset-0 bg-[#0f0f0f]/50" />
          <div className="relative flex flex-col items-center">
            <h2 className="font-display text-[36px] font-bold uppercase max-sm:text-[28px]">Новая коллекция</h2>
            <Divider className="mt-7 w-[130px]" />
            <a href="#new" className="mt-[30px] border border-white px-7 py-3 font-sans text-[18px] uppercase tracking-[1.8px] transition-colors hover:bg-white hover:text-black">Каталог</a>
          </div>
        </div>
      </section>
      <section className="grid min-h-[600px] grid-cols-[963.01fr_956.99fr] max-lg:grid-cols-1">
        <div className="relative min-h-[600px] bg-cover bg-center max-lg:min-h-[420px]" style={{ backgroundImage: `url("${assetUrl('collection-2018.png')}")` }}><div className="absolute inset-0 bg-[#0f0f0f]/50" /></div>
        <div className="flex h-[600px] flex-col items-center bg-black px-8 pt-[100px] text-center max-sm:h-auto max-sm:py-16">
          <h2 className="font-display text-[36px] uppercase max-sm:text-[28px]">Коллекция 2018</h2>
          <Divider className="mt-[35px]" />
          <p className="mt-[40px] max-w-[471px] text-[14px] leading-[1.5]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non rutrum ornare ut mattis habitant dui arcu. Sagittis amet nunc ut neque quis nibh arcu. Vivamus vestibulum nisi et venenatis sed scelerisque magna consectetur. Amet convallis quis gravida facilisis vulputate. Faucibus facilisi habitasse ipsum interdum dictum aliquet. Velit quis ullamcorper pulvinar nulla malesuada integer. Aenean praesent viverra nulla nullam natoque volutpat curabitur auctor. Viverra viverra ullamcorper scelerisque risus dignissim egestas. Id aliquam a aliquam egestas leo orci pharetra sed diam.
          </p>
          <a href="#new" className="mt-[60px] border border-white px-7 py-3 font-sans text-[18px] uppercase tracking-[1.8px] transition-colors hover:bg-white hover:text-black">Посмотреть коллекцию</a>
        </div>
      </section>
    </>
  )
}












