import { Button } from './ui/button'

export default function AboutMe() {
    return (
        <div className='flex py-20 pl-30'>
            <div>
                <p className='font-medium text-primary uppercase'>software engineering</p>
                <div className='grid gap-8'>
                    <h2 className='text-6xl'>Hello, my name is Huy Thái</h2>
                    <p className='text-2xl text-muted-foreground'>
                        Short text with details about you, what you do or your professional career. You can
                        add more information on the about page.
                    </p>
                    <div className='flex gap-3'>
                        <Button className='bg-primary text-gray-800'>Projects</Button>
                        <Button variant={'outline'} className='text-gray-800'>
                            Linkedin
                        </Button>
                    </div>
                </div>
            </div>

            <div className='h-100 min-w-1/2 bg-primary'>{/* <img src='' alt='' /> */}</div>
        </div>
    )
}
