import { TypeAnimation } from 'react-type-animation'
import { Button } from './ui/button'

export default function Intro() {
    return (
        <div className='flex max-w-360'>
            <div className='space-y-3 pt-28 pr-20 pl-32.5'>
                <p className='font-medium text-primary uppercase'>software engineering</p>
                <div className='grid gap-8'>
                    <h2 className='text-6xl font-bold'>
                        <TypeAnimation
                            sequence={[
                                'Hello, my name is Huy Thái', // text
                                5000, // pause 2s
                                '', // clear
                                1000, // pause 0.5s
                            ]}
                            wrapper='span'
                            speed={25}
                            repeat={Infinity}
                        />
                    </h2>
                    <p className='text-2xl text-muted-foreground'>
                        As a software engineer, I design and develop modern applications with a focus on
                        performance, scalability, and user experience.
                    </p>
                    <div className='flex gap-3'>
                        <Button className='bg-primary text-gray-800'>Projects</Button>
                        <Button
                            variant={'outline'}
                            className='text-gray-800'
                            onClick={() =>
                                window.open('https://www.linkedin.com/in/thai-huy-1bbba4352', '_blank')
                            }
                        >
                            Linkedin
                        </Button>
                    </div>
                </div>
            </div>

            <div className='aspect-square min-w-1/2 bg-primary'>{/* <img src='' alt='' /> */}</div>
        </div>
    )
}
