import iconSvg from './images/icon.svg'
import iconText from './images/icon_text.png'

export default function TopRightBrand() {
  return (
    <div className="absolute left-20 top-20 z-20">
      <div className="inline-flex items-center gap-[8px]">
        <img src={iconSvg} alt="Hexite icon" className="h-[100px] w-[100px] shrink-0 object-contain" />
        <img src={iconText} alt="Hexite" className="h-[45px] w-auto shrink-0 object-contain" />
      </div>
    </div>
  )
}
