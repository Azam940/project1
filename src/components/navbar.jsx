import React from 'react'
import logo from '../assets/logo.svg'
import telephone from '../assets/telephone.svg'
import telegram from '../assets/telegram.svg'
import vector from '../assets/vector.svg'
import soroq from '../assets/soroq.svg'

export default function Navbar() {
    return (
        <div className='container mx-auto  '>
            <section className='flex justify-center items-center p-4 gap-24'>
                <div className='flex gap-15 items-center'>
                <div>
                    <img className='' src={logo} alt="" />
                </div>
                <div className=''>
                    <div className='flex items-center gap-2'>
                        <p>Наши мессенджеры</p>
                        <div className='flex'>
                            <img src={telephone} alt="" />
                            <img src={telegram} alt="" />
                        </div>
                    </div>
                    <div className='flex'>
                        <img src={vector} alt="" />
                        <p>info@poland24.com.ua</p>
                    </div>
                </div>
                </div>

                <div className='flex flex-col'>
                    <p> <b>'zł</b> 00,00</p>
                    <p><b>€  </b> 00,00</p>
                </div>
                <div className='w-[165px] h-12 bg-[#EA0C0C] rounded-lg text-white text-center pt-3'>
                    <button>
                        Оформить заказ
                    </button>
                </div>
                <div>
                    <a href="#">Вход /Реестрация</a>
                </div>
            </section>
            <ul className='flex justify-center gap-20 items-center pb-2'>
                <li>
                    <a href="#">О компании </a>
                </li>
                <li>
                    <a href="#">Список магазину</a>
                </li>
                <li>
                    <a href="#">Отзывы</a>
                </li>
                <li>
                    <a href="#">Вопрос -ответ</a>
                </li>
                <li>
                    <a href="#">Калькулятор</a>
                </li>
                <li>
                    <a href="#">Контакты</a>
                </li>
                <li className='flex items-center bg-[#00BA88] text-white rounded-md'>
                    <a href="#" className='flex p-1'><img src={soroq} alt="" /> Помощь в поиске товаров</a>
                </li>
            </ul>
            <hr  className='pb-2'/>
        </div>
    )
}
