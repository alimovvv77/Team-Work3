import { GoCheckCircleFill } from "react-icons/go";
import vite7 from '../assets/vite7.png'
import './Section4.css'

export const Section4 = () => {
  return (
    <>
        <h1>API Midjourney и ChatGPT</h1>
    <section className='journey'>
        <div className="journeytext">
            <h2>Интегрируйте ChatGPT и Midjourney <br /> в ваши проекты, пишите плагины!</h2>
            <div className="journeytext2">                                
                <GoCheckCircleFill /> <p>Настоящий Midjourney 5.3 <br />- 0.2 копейки за каждый запрос</p>
            </div>
            <div className="journeytext2">                                
                <GoCheckCircleFill /> <p>Настоящий Midjourney 5.3 <br />- 0.2 копейки за каждый запрос</p>
            </div>
            <p className="underline">Смотреть документацию</p>
        </div>
        <div className="journeyimg">
            <img src={vite7} alt="" />
        </div>
    </section>
    </>
  )
}
