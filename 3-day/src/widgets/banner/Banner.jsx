import s from './Banner.module.scss'
import img from '../../shared/images/banner.jpg'

export const Banner = () => {
    return (
        <div className={s.banner}>
            <img className={s.image} src={img} alt="banner" />
            <div className={s.text__CTA}>
                <div className={s.text}>
                    <h1 className={s.text__title}>
                        We Help You Make <br />
                        Modern Furniture
                    </h1>
                    <p className={s.text__description}>
                        All of our furniture uses the best
                        materials and choices for our
                        customers.All of our furniture
                        uses the best materials
                    </p>
                </div>
                <button className={s.text__button}>Explore More</button>
            </div>
        </div>
    )
}

