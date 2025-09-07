import { Form } from '@inertiajs/react'
import { LoaderCircle } from 'lucide-react'
import InputError from './input-error'
import SectionTitle from './section-title'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'

export default function Contacts() {
    return (
        <div id='contacts' className='flex flex-col items-center justify-center gap-20'>
            <SectionTitle title='Contacts' />

            <Form className='w-100 max-w-full'>
                {({ processing, errors }) => (
                    <div className='grid gap-6'>
                        <div className='grid gap-2'>
                            <Label htmlFor='name'>Name</Label>
                            <Input id='name' type='text' name='name' required className='bg-white' />
                            <InputError message={errors.name} />
                        </div>

                        <div className='grid gap-2'>
                            <Label htmlFor='email'>Email address</Label>
                            <Input
                                id='email'
                                type='email'
                                name='email'
                                required
                                autoComplete='email'
                                className='bg-white'
                            />
                            <InputError message={errors.email} />
                        </div>

                        <div className='grid gap-2'>
                            <Label htmlFor='message'>Message</Label>
                            <Textarea id='message' name='message' required className='bg-white' />
                            <InputError message={errors.message} />
                        </div>

                        <Button
                            type='submit'
                            className='mt-4 w-full bg-primary text-gray-800'
                            tabIndex={4}
                            disabled={processing}
                        >
                            {processing && <LoaderCircle className='h-4 w-4 animate-spin' />}
                            Send
                        </Button>
                    </div>
                )}
            </Form>
        </div>
    )
}
