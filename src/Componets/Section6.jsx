import './Section6.css'
import { LuMoveDown } from "react-icons/lu";


export const Section6 = () => {
  return (
    <div className="Section6">
        <h1>Часто задаваемые вопросы</h1>
            <div className='question'>
                <div>
                    <p>Как и на какой версии работает Chad?</p>
                    <LuMoveDown />
                </div>
                <div>
                    <p>Что будет, если израсходуются лимит слов раньше <br /> окончания месяца? </p>
                    <LuMoveDown />
                </div>
                <div>
                    <p>Как считается количество слов, указанное в тарифах? </p>
                    <LuMoveDown />
                </div>
                <div>
                    <p>Почему сервис платный?</p>
                    <LuMoveDown />
                </div>
                <div>
                    <p>Если у меня возникнут вопросы или сложности, мне помогут?</p>
                    <LuMoveDown />
                </div>
            </div>

    </div>
  )

}
