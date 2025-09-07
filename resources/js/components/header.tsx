import { router } from '@inertiajs/react'

export default function Header() {
    const headerNav = [
        { title: 'About', href: '#about' },
        { title: 'Projects', href: '#projects' },
        { title: 'Contacts', href: '#contacts' },
    ]

    return (
        <header className='fixed inset-x-0 top-0 z-50'>
            <div className='mx-auto flex justify-between bg-transparent px-30'>
                <span className='cursor-pointer py-4 font-bold select-none' onClick={() => router.visit('/')}>
                    Huy Thái
                </span>
                <ul className='flex gap-12'>
                    {headerNav.map((headerItem, index) => (
                        <a href={headerItem.href} className='group py-4'>
                            <li
                                key={index}
                                className="relative cursor-pointer font-medium after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-gray-600 after:transition-[width] after:duration-[0.3s] after:ease-[ease] after:content-[''] group-hover:after:w-full"
                            >
                                {headerItem.title}
                            </li>
                        </a>
                    ))}
                </ul>
            </div>
        </header>
    )
}
