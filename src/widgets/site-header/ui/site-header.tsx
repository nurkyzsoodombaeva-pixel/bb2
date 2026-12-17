import { assetUrl } from '../../../shared/lib/asset-url'

const links = [
  { label: 'Понравилось', active: true },
  { label: 'личный кабинет' },
  { label: 'настройки' },
]

export function SiteHeader() {
  return (
    <header className="w-full">
      <div className="h-11 bg-black text-[12px] text-porten-muted">
        <div className="mx-auto flex h-full max-w-[1110px] items-center justify-between px-5 xl:px-0">
          <div className="flex items-center gap-3 whitespace-nowrap">
            <img src={assetUrl('phone.svg')} alt="" className="h-4 w-4" />
            <span>8 (812) 123-45-67 | Работаем 7 дней в неделю | 9:00 — 18:00</span>
          </div>
          <a href="#" className="flex items-center gap-2 whitespace-nowrap text-porten-muted ">
            <img src={assetUrl('login.svg')} alt="" className="h-[14px] w-[14px]" />
            Войти / Регистрация
          </a>
        </div>
      </div>
      <div className="h-20 bg-porten-nav">
        <div className="mx-auto flex h-full max-w-[1110px] items-center justify-between px-5 xl:px-0">
          <a href="#top" className="font-brand text-[36px] font-bold leading-none text-white">PORTEN</a>
          <nav className="flex h-full items-center text-[14px] uppercase max-md:hidden" aria-label="Основная навигация">
            {links.map(({ label, active }) => (
              <a key={label} href={label === 'Понравилось' ? '#new' : '#account'} className={`flex h-full items-center px-5 transition-colors hover:bg-[#1f1f1f] hover:text-white ${active ? 'bg-[#1f1f1f] text-white' : 'text-porten-muted'}`}>
                {label}
              </a>
            ))}
            <a href="#cart" aria-label="Корзина" className="ml-8 p-2"><img src={assetUrl('cart.svg')} alt="" className="h-[22px] w-[22px]" /></a>
            <a href="#search" aria-label="Поиск" className="ml-5 p-2"><img src={assetUrl('search.svg')} alt="" className="h-[22px] w-[22px]" /></a>
          </nav>
          <div className="flex items-center gap-5 md:hidden">
            <a href="#cart" aria-label="Корзина"><img src={assetUrl('cart.svg')} alt="" className="h-5 w-5" /></a>
            <a href="#search" aria-label="Поиск"><img src={assetUrl('search.svg')} alt="" className="h-5 w-5" /></a>
            <a href="#menu" aria-label="Меню" className="text-2xl">☰</a>
          </div>
        </div>
      </div>
    </header>
  )
}

