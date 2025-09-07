import { BgFooter, InstagramIcon, LinkedinIcon, MailIcon } from '@/assets'

export default function Footer() {
    return (
        <footer className='relative mx-auto h-fit'>
            <BgFooter className='h-full w-full' />
            <div className='absolute top-1/4 left-1/2 grid -translate-x-1/2 gap-8'>
                <div className='flex gap-6'>
                    <InstagramIcon />
                    <LinkedinIcon />
                    <MailIcon />
                </div>
                <p className='text-center text-gray-500'>Huy Thái {new Date().getFullYear()}</p>
            </div>
        </footer>
    )
}
