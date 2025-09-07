import { Button } from './ui/button'

export default function AboutMe() {
    return (
        <div id='about' className='flex max-w-360 gap-20 px-32.5'>
            <div className='aspect-square w-1/2 max-w-131 flex-none rounded-full bg-primary'>
                {/* <img src='' alt='img' /> */}
            </div>

            <div className='space-y-8 self-center'>
                <h2 className='text-5xl font-semibold'>About me</h2>
                <p className='text-2xl text-muted-foreground'>
                    I'm a dedicated Software Engineer with <code>[number]</code> years of experience in
                    designing, developing, and deploying scalable software solutions. My expertise lies in{' '}
                    <code>
                        [list core expertise, e.g., full-stack development, cloud computing, mobile
                        applications]
                    </code>
                    . I've played a key role in the entire software development lifecycle, from gathering
                    requirements to maintenance, and I am adept at working within an agile environment to
                    deliver high-quality products.
                </p>
                <Button className='bg-primary text-gray-800'>Resume</Button>
            </div>
        </div>
    )
}
