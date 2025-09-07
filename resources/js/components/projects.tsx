import ImgProject from '@/assets/images/img-project.jpg'
import SectionTitle from './section-title'
import { Button } from './ui/button'

type ProjectItemProps = {
    reverse?: boolean
    imgSrc?: string
    imgAlt?: string
}

function ProjectItem({ reverse = false }: ProjectItemProps) {
    return (
        <div
            className={`grid aspect-[992/524] max-w-248 grid-cols-2 overflow-hidden rounded-xl border bg-white`}
        >
            <div className={`flex items-center justify-center p-22 ` + `${reverse ? 'order-1' : ''}`}>
                <div className={`flex flex-col gap-6`}>
                    <h2 className='text-4xl font-semibold'>Project's name</h2>
                    <p className='text-sm text-muted-foreground'>
                        I created this personal project in order to show how to create an interface in Figma
                        using a portfolio as an example.
                    </p>
                    <Button variant='outline' className='w-fit rounded-full'>
                        View project
                    </Button>
                </div>
            </div>
            <div className='flex items-center justify-center'>
                <img
                    src={ImgProject}
                    alt='img project'
                    className='h-full w-full object-cover transition-all duration-400 hover:scale-105'
                />
            </div>
        </div>
    )
}

export default function Projects() {
    return (
        <div id='projects' className='flex flex-col items-center gap-20'>
            <SectionTitle title='Projects' />

            {Array(2)
                .fill(0)
                .map((value, index) => (
                    <ProjectItem key={index} reverse={index % 2 !== 0} />
                ))}

            <Button variant='outline' className='w-fit rounded-full'>
                See more projects
            </Button>
        </div>
    )
}
