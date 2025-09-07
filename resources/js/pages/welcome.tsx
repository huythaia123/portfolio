import AboutMe from '@/components/about-me'
import Contacts from '@/components/contacts'
import Intro from '@/components/intro'
import Projects from '@/components/projects'
import DefaultLayout from '@/layouts/default-layout'
import { Head } from '@inertiajs/react'

export default function Welcome() {
    return (
        <>
            <Head title='Welcome' />
            <DefaultLayout>
                <div className='mx-auto max-w-360 space-y-20'>
                    <Intro />
                    <AboutMe />
                    <Projects />
                    <Contacts />
                </div>
            </DefaultLayout>
        </>
    )
}
