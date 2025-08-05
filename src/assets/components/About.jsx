import React from 'react'

const About = () => {
    return (
        <div>
            <div className="sm:flex items-center max-w-screen-xl">
                <div className="sm:w-1/2 p-10">
                    <div className="image object-center text-center">
                        <img src="https://i.imgur.com/WbQnbas.png" />
                    </div>
                </div>
                <div className="sm:w-1/2 p-5">
                    <div className="text">
                        <span className="text-gray-500 border-b-2 border-indigo-600 uppercase">About us</span>
                        <h2 className="my-4 font-bold text-3xl  sm:text-4xl ">About <span className="text-indigo-600">Our Company</span>
                        </h2>
                        <p className="text-gray-700">
                            <strong>Who We Are</strong>
                            <p>
                                We're a team of passionate software developers who build innovative digital solutions. We believe in the power of technology to transform businesses and are committed to creating high-quality, impactful software that helps our clients succeed. From custom web applications to mobile apps, we're dedicated to turning your ideas into reality.
                            </p>

                            <strong> What We Do</strong>

                            <p>
                                We specialize in a range of services designed to meet your specific needs, including:
                            </p>

                            <p>
                                <strong> Custom Software Development: </strong>
                                Building bespoke applications tailored to your business requirements.
                            </p>
                            <p>
                                <strong>Mobile App Development: </strong>
                                Creating engaging and intuitive apps for iOS and Android.
                            </p>
                            <p>
                                <strong>Web Development: </strong>
                                Crafting responsive, high-performance websites and web applications.
                            </p>
                            <p>
                                <strong>UI/UX Design: </strong>
                                Designing user-friendly interfaces that provide an exceptional experience.
                            </p>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
