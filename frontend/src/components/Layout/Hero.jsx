import React from 'react'

const Hero = () => {
    return (
        <section className='relative'>
            <img
                src="https://img.freepik.com/premium-photo/burning-candle-beige-background-aesthetic-composition-home-interior-comfort-spa-relax_1071931-42239.jpg"
                alt="Ember"
                className='w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover'
            />
            <div className='absolute inset-0 bg-opacity-5 flex items-center justify-center'>
                <div className='text-center text-white p-6'>
                    <h1 className='text-4xl md:text-9xl font-medium uppercase tracking-tighter mb-4' style={{fontFamily: 'Poiret'}}>
                        Ember <br />
                    </h1>
                    <p className='text-sm tracking-tighter md:text-lg mb-6'>
                        Let warmth find you
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Hero