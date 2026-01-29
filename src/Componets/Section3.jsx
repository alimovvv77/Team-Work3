import './Section3.css'
import vita from '../assets/vita.png'
import vita2 from '../assets/vita2.png'
import vita3 from '../assets/vita3.png'
import vita4 from '../assets/vita4.png'
import vita5 from '../assets/vita5.png'
import vita6 from '../assets/vita6.png'

export const Section3 = () => {
  return (
    <section className="reviews">
       <div className="reviewtext">
         <h1>Сообщество и отзывы</h1>
        <h3>Поддержка, обновления и отзывы о сервисе в Telegram чате</h3>
       </div>
       <div className="reviewcards">
         <div className="reviewcard">
           <div className="smallcard">
            <img src={vita} alt="" />
            <div>
                <p>Данил</p>
                <small>@stllgeekin</small>
            </div>
           </div><br />
           <p>Спасибо за бот! Использовала для копирайта в соцсетях, под <br /> классные идеи для рубрик) <br /> Работает быстрее, чем обычны<br /> не тупит, так как не нужен VPN</p>
        </div>
        <div className="reviewcard">
           <div className="smallcard">
            <img src={vita2} alt="" />
            <div>
                <p>@stllgeekin</p>
                <small>@denisshvts</small>
            </div>
           </div><br />
           <p>Спасибо за бот! Использовала для копирайта в соцсетях, под <br /> классные идеи для рубрик) <br /> Работает быстрее, чем обычны<br /> не тупит, так как не нужен VPN</p>
        </div>
         <div className="reviewcard">
           <div className="smallcard">
            <img src={vita3} alt="" />
            <div>
                <p>Миша</p>
                <small>@dancerflexerr</small>
            </div>
           </div><br />
           <p>Спасибо за бот! Использовала для копирайта в соцсетях, под <br /> классные идеи для рубрик) <br /> Работает быстрее, чем обычны<br /> не тупит, так как не нужен VPN</p>
        </div> 
       
       </div>
        <div className='reviewcards'>
             <div className="reviewcard">
           <div className="smallcard">
            <img src={vita4} alt="" />
            <div>
                <p>Маша</p>
                <small>@solo_maa</small>
            </div>
           </div><br />
           <p>Спасибо за бот! Использовала для копирайта в соцсетях, под <br /> классные идеи для рубрик) <br /> Работает быстрее, чем обычны<br /> не тупит, так как не нужен VPN</p>
        </div> 
         <div className="reviewcard">
           <div className="smallcard">
            <img src={vita5} alt="" />
            <div>
                <p>Саша</p>
                <small>@orthdxbully</small>
            </div>
           </div><br />
           <p>Спасибо за бот! Использовала для копирайта в соцсетях, под <br /> классные идеи для рубрик <br /> Работает быстрее, чем обычны<br /> не тупит, так как не нужен VPN</p>
        </div> 
         <div className="reviewcard">
           <div className="smallcard">
            <img src={vita6} alt="" />
            <div>
                <p>Вита</p>
                <small>@wintervi</small>
            </div>
           </div><br />
           <p>Спасибо за бот! Использовала для копирайта в соцсетях, под <br /> классные идеи для рубрик <br /> Работает быстрее, чем обычны<br /> не тупит, так как не нужен VPN</p>
        </div> 

        </div>
 

        
    </section>
  )
}
