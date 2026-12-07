import { BadgeCheck, ShieldCheck, Truck } from 'lucide-react'
import image from '../../shared/images/banner2.png'
import s from './Banner2.module.scss'

const features = [
    {
        title: 'Best Quality',
        description: 'All of our furniture uses the best materials and choices',
        Icon: ShieldCheck,
    },
    {
        title: '100% Secure',
        description: 'All of our furniture uses the best materials and choices',
        Icon: BadgeCheck,
    },
    {
        title: 'Free Shipping',
        description: 'All of our furniture uses the best materials and choices',
        Icon: Truck,
        freeLabel: true,
    },
]

export const Banner2 = () => (
    <section className={s.about} aria-labelledby="about-title">
        <div className={s.imageFrame}>
            <img className={s.image} src={image} alt="Living room with a green sofa" />
        </div>
        <div className={s.content}>
            <h2 className={s.title} id="about-title">
                About Us
            </h2>
            <p className={s.description}>
                All of our furniture uses the best materials and choices for our
                customers. All of our furniture uses the best materials
            </p>
            <ul className={s.features}>
                {features.map(({ title, description, Icon, freeLabel }) => (
                    <li className={s.feature} key={title}>
                        <span className={s.iconWrap} aria-hidden="true">
                            {freeLabel && <span className={s.freeLabel}>FREE</span>}
                            <Icon className={s.icon} />
                        </span>
                        <div>
                            <h3 className={s.featureTitle}>{title}</h3>
                            <p className={s.featureDescription}>{description}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </section>
)
