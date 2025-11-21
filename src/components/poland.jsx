import React from 'react'
import image from '../assets/Image.png'

const Poland = () => {
    return (
        <div className='container mx-auto bg-[#F2F2F2] pb-16'>
            <div className='flex justify-center gap-[85px]'>
                <div>
                    <div className='flex gap-6 pb-16'>
                        <div className='w-2 h-24 bg-[#EA0C0C]'>

                        </div>
                        <div>
                            <h1 className='font-extrabold text-[40px] leading-[120%] tracking-[0px]'>О нас</h1>
                            <p className='font-normal text-2xl leading-[140%] tracking-[0px]'>15 лет опыт производства. Знаем все доставке</p>
                        </div>
                    </div>
                    <div>
                        <p className='pb-16 font-normal text-2xl leading-[140%] tracking-[0px]'>Компания Poland24 осуществляет доставку из <br /> любого магазина/поставщика/производителя <br /> стран Евросоюза, которые осуществляют <br /> доставку товара курьером в Польшу.
                        </p>
                        <button className='w-32 h-12 border-2 border-[#95A4AA] rounded-2'>
                            Подробнее
                        </button>
                    </div>
                </div>
                <img src={image} alt="" />
            </div>
        </div>
    )
}

export default Poland