type Props = {
    title: string
}

export default function SectionTitle({ title }: Props) {
    return (
        <h2 className='relative w-fit text-center text-5xl font-semibold after:absolute after:right-0 after:-bottom-4 after:left-0 after:h-1 after:rounded-full after:bg-primary after:content-[""]'>
            {title}
        </h2>
    )
}
