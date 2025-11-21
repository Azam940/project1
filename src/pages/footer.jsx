import React from 'react'
import logo2 from '../assets/logo2.svg'

const Footer = () => {
    return (
        <div className='container mx-auto bg-[#1E2122]'>
            <div className='flex pt-16 pb-16 justify-center gap-17'>
                <div>
                    <img src={logo2} alt="" />
                    <p className='text-[#D2D3D3] pt-8 font-normal text-sm leading-[120%]'>
                        Copyright © 2022 Poland24.com.ua. <br />
                        Все права защищены.
                    </p>
                </div>

                <ul>
                    <h1 className='font-bold text-base pb-4 text-white'>Навигация</h1>
                    <li><a className='text-white pb-3 text-sm' href="#">О компании</a></li>
                    <li><a className='text-white pb-3 text-sm' href="#">Доставка из магазинов Европы</a></li>
                    <li><a className='text-white pb-3 text-sm' href="#">Список магазинов</a></li>
                    <li><a className='text-white text-sm' href="#">Отзывы</a></li>
                </ul>

                <ul>
                    <li><a className='text-white pb-3 text-sm' href="#">FAQ</a></li>
                    <li><a className='text-white pb-3 text-sm' href="#">Товар на складе в Украине</a></li>
                    <li><a className='text-white text-sm' href="#">Правили магазина</a></li>
                </ul>

                <div>
                    <p className='font-medium text-sm text-white'>Мы в соц.сетях:</p>

                    <div className='flex gap-2'>

                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <g clipPath="url(#clip0)">
                                <path d="M16 32C24.8366..." fill="#3B5998" />
                                <path d="M20.023..." fill="white" />
                            </g>
                            <defs>
                                <clipPath id="clip0">
                                    <rect width="32" height="32" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>

                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <g clipPath="url(#clip1)">
                                <path d="M16 32C24.836..." fill="#4D76A1" />
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M15.3952 23.0173..."
                                    fill="white"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip1">
                                    <rect width="32" height="32" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>

                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <g clipPath="url(#clip2)">
                                <circle cx="16" cy="16" r="12" fill="#FDFDFE" />
                                <path d="M20.769..." fill="url(#paint0)" />
                                <path d="M16.0005..." fill="#E84147" />
                                <path d="M16 0C7.1638..." fill="url(#paint1)" />
                            </g>
                            <defs>
                                <linearGradient id="paint0" x1="10" y1="24" x2="22.66" y2="8" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#E18129" />
                                    <stop offset="0.27" stopColor="#F7591A" />
                                    <stop offset="0.95" stopColor="#C106AF" />
                                </linearGradient>
                                <radialGradient id="paint1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
                                    gradientTransform="translate(9.33 27.33) rotate(-48.81) scale(28.34)">
                                    <stop stopColor="#F5DF82" />
                                    <stop offset="0.25" stopColor="#DE7627" />
                                    <stop offset="0.48" stopColor="#D50453" />
                                    <stop offset="0.71" stopColor="#C301A5" />
                                    <stop offset="0.97" stopColor="#3333E8" />
                                </radialGradient>
                                <clipPath id="clip2">
                                    <rect width="32" height="32" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>

                    </div>

                </div>
                    <div className='pt-5'>
                        <p className='text-white text-sm'>Контакты</p>

                        <div className='flex gap-2'>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M8 5.00031..."
                                    fill="white"
                                />
                            </svg>

                            <p className='text-white text-sm'>
                                Украина, Жовква, ул. Набержная, 1
                            </p>
                        </div>
                        <div className='flex gap-2'>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M8 5.00031..."
                                    fill="white"
                                />
                            </svg>

                            <p className='text-white text-sm'>
                                Время работы с 10:00 до 19:00
                            </p>
                        </div>
                        <div className='flex gap-2'>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M8 5.00031..."
                                    fill="white"
                                />
                            </svg>

                            <p className='text-white text-sm'>
                                +38 (093) 496 58 00  
                            </p>
                        </div>

                        <div className='flex gap-2'>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M8 5.00031..."
                                    fill="white"
                                />
                            </svg>

                            <p className='text-[#9D7B6D] text-sm'>
                                poland24.com.ua
                            </p>
                        </div>
                    </div>

            </div>
        </div>
    )
}

export default Footer
