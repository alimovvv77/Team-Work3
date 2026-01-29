import './Section5.css'
import { GoCheckCircleFill } from "react-icons/go";
import { TiDelete } from "react-icons/ti";


export const Section5 = () => {
  return (
    <section className='trafic'>
        <h1>Выберите тарифный план</h1>
        <div className='cardscon'>
            <div className="cards">
               <div className='textal'>
                 <h2>Тариф PRO за 1 ₽</h2><br />
                <h3>1  месяц</h3>
               </div>
                <div className='vites2'>
                    <GoCheckCircleFill /> <p>Доступ без VPN</p>
                </div>
                 <div className='vites'>
                    <GoCheckCircleFill /> <p>Не нужен номер <br /> телефона <br />и иностранная карта</p>
                </div>
                 <div className='vites'>
                    <GoCheckCircleFill /> <p>Безлимит GPT 3,5 Turbo</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к <br /> Midjourney</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к <br /> GPT4</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к Midjourney</p>
                </div>
                <div className='vites'>
                    <TiDelete /> <p>Доступ к Api GPT и Midjourney</p>
                </div>
                <button>Выбрать тариф</button>
            </div>

             <div className="cards2">
               <div className='textal'>
                <p className='toptext'>Чаще всего выбирают</p>
                 <h2>Тариф PRO за 1 ₽</h2><br />
                <h3>1  месяц</h3>
               </div>
                <div className='vites2'>
                    <GoCheckCircleFill /> <p>Доступ без VPN</p>
                </div>
                 <div className='vites'>
                    <GoCheckCircleFill /> <p>Не нужен номер <br /> телефона <br />и иностранная карта</p>
                </div>
                 <div className='vites'>
                    <GoCheckCircleFill /> <p>Безлимит GPT 3,5 Turbo</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к <br /> Midjourney</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к <br /> GPT4</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к Midjourney</p>
                </div>
                <div className='vites'>
                    <TiDelete /> <p>Доступ к Api GPT и Midjourney</p>
                </div>
                <button>Выбрать тариф</button>
                <p>Первый месяц за 1 рубль далее по 599₽ в месяц</p>
            </div>

             <div className="cards">
               <div className='textal'>
                 <h2>Тариф PRO за 1 ₽</h2><br />
                <h3>1  месяц</h3>
               </div>
                <div className='vites2'>
                    <GoCheckCircleFill /> <p>Доступ без VPN</p>
                </div>
                 <div className='vites'>
                    <GoCheckCircleFill /> <p>Не нужен номер <br /> телефона <br />и иностранная карта</p>
                </div>
                 <div className='vites'>
                    <GoCheckCircleFill /> <p>Безлимит GPT 3,5 Turbo</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к <br /> Midjourney</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к <br /> GPT4</p>
                </div>
                <div className='vites'>
                    <GoCheckCircleFill /> <p>25 запросов в день к Midjourney</p>
                </div>
                <div className='vites'>
                    <TiDelete /> <p>Доступ к Api GPT и Midjourney</p>
                </div>
                <button>Выбрать тариф</button>
            </div>
            

        </div>

    </section>
  )
}
