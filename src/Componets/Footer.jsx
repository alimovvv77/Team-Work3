import vector2 from '../assets/vector2.png'
import { IoLogoVk } from "react-icons/io5";
import { RiTelegram2Fill } from "react-icons/ri";

import './Footer.css'

export const Footer = () => {
  return (
    <>
    <footer className="footer">
        <div className="topfooter">
            <img src={vector2} alt="" />
            <p>Что может</p>
            <p>Как работает</p>
            <p>Отзывы</p>
            <p>Тарифы</p>
            <p>Для бизнеса</p>
            <p>Вопросы</p>
            <p>Блог</p>
            <p>hello@chadgpt.ru</p>
            <IoLogoVk />
            <RiTelegram2Fill />
        </div>
        
    </footer>
    <div className='footertext'>
            <p>При использовании сервиса вы соглашаетесь c правилами <br /> использования.  Мы не имеем отношения к OpenAI, не <br /> распространяем их ПО. Условия использования Chad.</p>  
            <p>© 2022 — 2023 «Chad» <br />Политика конфиденциальности</p>


        </div>
        </>
  )
}
