import React from 'react'
import slaydi from '../assets/slaydi.svg'

export default function FirstPage() {

  return (
    <div className='container mx-auto'>
      <div className='flex justify-center items-center gap-[120px]'>

        <div>
          <h1 className='font-extrabold text-[40px] leading-[120%] tracking-[0px] pb-8 '>Быстрая доставка <br />
            товаров из Польши <br />
            и стран Еврорзоюза <br />
            в Украину</h1>
          <p className='font-normal text-2xl leading-[140%] tracking-[0px] pb-[186px]'>оцени новый уровень в качестве <br />
            обслуживания и скорости доставки</p>
          <div className="w-[520px] h-16 bg-white rounded-xl flex items-center p-2 gap-3 border-5 border-[#FBCECE]">
            <input
              className="w-[382px] h-12 bg-[#F2F2F2] p-3 rounded-xl text-[16px] outline-none border border-transparent"
              type="text"
              placeholder="Вставить ссылку на товар*"
            />

            <button
              className="h-12 px-6 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold"
            >
              Заказать
            </button>
          </div>
        </div>
        <img className='w-[738px] ' src={slaydi} alt=""  />
      </div>
    </div>
  )
}
