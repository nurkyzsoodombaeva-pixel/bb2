import { assetUrl } from '../../../shared/lib/asset-url'

const categories = ['часы', 'браслеты', 'ремни', 'ювелирные изделия', 'запонки']

export function SiteFooter() {
  return (
    <footer id="account">
      <div className="relative -mt-[6px] min-h-[400px] bg-cover bg-center px-5 pb-16 pt-[74px] max-md:py-14" style={{ backgroundImage: `url("${assetUrl('footer.png')}")` }}>
        <div className="absolute inset-0 bg-[#0f0f0f]/50" />
        <div className="relative mx-auto grid max-w-[1110px] grid-cols-3 gap-[30px] max-md:grid-cols-1 max-md:gap-10">
          <section>
            <h2 className="font-display text-[24px] uppercase">О магазине</h2>
            <p className="mt-8 text-[14px] leading-[1.5]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper viverra nunc cursus tortor lectus nunc nulla nibh. Egestas amet consectetur vel vitae aliquam dictum suspendisse. Lobortis eget consequat, tellus et et sed turpis. Pretium quisque vitae, amet, porttitor odio ultricies massa pharetra leo. Et ipsum urna fames in sit mi ultrices nisi, nunc.</p>
          </section>
          <section>
            <h2 className="font-display text-[24px] uppercase">Категории</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((category) => <a key={category} href="#new" className="bg-black px-5 py-[10px] text-[14px] text-porten-light transition-colors hover:bg-[#1f1f1f]">{category}</a>)}
            </div>
          </section>
          <section>
            <h2 className="font-display text-[24px] uppercase">Рассылка</h2>
            <p className="mt-8 text-[14px] leading-[1.5]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper viverra nunc cursus tortor lectus nunc nulla nibh.</p>
            <form className="mt-7 flex" onSubmit={(event) => event.preventDefault()}>
            </form>
          </section>
        </div>
      </div>
      <div className="-mt-[2px] h-[50px] bg-black text-[12px] text-porten-light">
        <div className="mx-auto flex h-full max-w-[1110px] items-center justify-between px-5 xl:px-0">
          <span>© 2020 Все права защищены</span>
          <span>Сделано Figma.info</span>
        </div>
      </div>
    </footer>
  )
}




