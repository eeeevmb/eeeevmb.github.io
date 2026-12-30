import './card.css'
import Tenshi from './assets/tenshi.jpg'
import socials from './socials.js'

export default function Card() {

    return (
        <div className="card">
            <a
                href="https://www.pixiv.net/artworks/90639016"
                target="_blank"
                rel="noopener noreferrer"
                className="avatar">
                <img src={Tenshi} alt="Tenshi"/>
            </a>
            <div className="line"></div>
            <h2>@evmb</h2>
            <ul className="info">
                <li>Computer Science Student</li>
                <li>Java Developer, learning React</li>
                <li>I speak Chinese and English(not so fluent🥲)</li>
                <li>Rhythm games enjoyer, playing Arcaea, Osu!, DJMAX.</li>
                <li>Touhou fan</li>
                <li>Appreciate smart people.</li>
            </ul>
            <ul className="social">
                {
                    socials.map(social => {
                        return (
                            <li key={social.id}>
                                <a href={social.link}>
                                    <social.icon color={social.color}/>
                                </a>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}