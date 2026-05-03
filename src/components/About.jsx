import React from 'react'

const About = ({ img, title, text }) => {
    return (
        <section className="about">
            <div className="container about__wrap">
                <h2 className="about__title">{title.about}</h2>
                <p className="about__desc">
                    {text.about}
                </p>
                <div className="about__img">
                    <img src={img.office} alt="" />
                </div>
            </div>
        </section>
    )
}

export default About