import { FC, ReactElement } from "react"

export const Matkul: FC = (): ReactElement => {

    return(
<div className="w-full h-full justify-start items-start gap-7 inline-flex">
  <div className="w-full h-full relative">
    <div className="left-[28px] top-0 absolute flex-col justify-center items-start gap-2 inline-flex">
      <div className="text-neutral-900 text-base font-normal font-['Montserrat'] leading-normal">Artificial Intelligence</div>
      <div className="text-neutral-900 text-[28px] font-semibold font-['Montserrat'] leading-[38px]">30%</div>
    </div>
    <div className="w-4 h-4 left-0 top-[6px] absolute bg-amber-400 rounded-[100px]" />
  </div>
</div>
    )
}

